-- =============================================================================
-- 006_nexora_security_hardening.sql
-- Hardens profile immutability (id, email), prevents cross-tenant project_id
-- linking on tasks/notes, disables direct PostgREST inserts to ai_conversations,
-- enforces DB-level length constraints, and validates RPC arguments.
-- =============================================================================

-- 1. Protect id and email alongside role, plan, and ai_credits_used on profiles
create or replace function private.protect_profile_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if new.id is distinct from old.id
       or new.email is distinct from old.email
       or new.role is distinct from old.role
       or new.plan is distinct from old.plan
       or new.ai_credits_used is distinct from old.ai_credits_used then
      raise exception 'Permission denied: cannot modify protected account attributes'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

-- 2. Prevent cross-tenant FK IDOR on tasks.project_id and notes.project_id
drop policy if exists "tasks_insert_own" on public.tasks;
create policy "tasks_insert_own" on public.tasks
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      project_id is null
      or exists (
        select 1
        from public.projects p
        where p.id = project_id
          and p.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "tasks_update_own" on public.tasks;
create policy "tasks_update_own" on public.tasks
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      project_id is null
      or exists (
        select 1
        from public.projects p
        where p.id = project_id
          and p.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "notes_insert_own" on public.notes;
create policy "notes_insert_own" on public.notes
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      project_id is null
      or exists (
        select 1
        from public.projects p
        where p.id = project_id
          and p.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "notes_update_own" on public.notes;
create policy "notes_update_own" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      project_id is null
      or exists (
        select 1
        from public.projects p
        where p.id = project_id
          and p.user_id = (select auth.uid())
      )
    )
  );

-- 3. Disallow direct PostgREST inserts into ai_conversations (writes must go through consume_ai_credit)
drop policy if exists "ai_conversations_insert_own" on public.ai_conversations;

-- 4. Database-level length and format constraints matching application Zod schemas
alter table public.profiles
  drop constraint if exists profiles_full_name_len,
  drop constraint if exists profiles_bio_len,
  drop constraint if exists profiles_avatar_url_len;

alter table public.profiles
  add constraint profiles_full_name_len check (char_length(full_name) <= 100),
  add constraint profiles_bio_len check (char_length(bio) <= 400),
  add constraint profiles_avatar_url_len check (
    avatar_url = '' or (char_length(avatar_url) <= 500 and avatar_url ~* '^https?://')
  );

alter table public.projects
  drop constraint if exists projects_description_len;
alter table public.projects
  add constraint projects_description_len check (char_length(description) <= 1000);

alter table public.tasks
  drop constraint if exists tasks_notes_len;
alter table public.tasks
  add constraint tasks_notes_len check (char_length(notes) <= 1000);

alter table public.notes
  drop constraint if exists notes_content_len,
  drop constraint if exists notes_tags_count;
alter table public.notes
  add constraint notes_content_len check (char_length(content) <= 10000),
  add constraint notes_tags_count check (coalesce(array_length(tags, 1), 0) <= 10);

alter table public.saved_tools
  drop constraint if exists saved_tools_fields_len;
alter table public.saved_tools
  add constraint saved_tools_fields_len check (
    tool_slug ~ '^[a-z0-9-]+$'
    and char_length(tool_slug) between 2 and 80
    and char_length(tool_name) between 1 and 100
    and char_length(category) between 1 and 40
  );

alter table public.ai_conversations
  drop constraint if exists ai_conversations_lengths;
alter table public.ai_conversations
  add constraint ai_conversations_lengths check (
    char_length(workflow_id) between 1 and 80
    and char_length(prompt) <= 4000
    and char_length(response) <= 32000
  );

alter table public.notifications
  drop constraint if exists notifications_action_href_safe;
alter table public.notifications
  add constraint notifications_action_href_safe check (
    action_href is null or (action_href like '/%' and action_href not like '//%')
  );

-- 5. Harden consume_ai_credit_impl input validation & admin RPC existence checks
create or replace function private.consume_ai_credit_impl(
  p_workflow_id text,
  p_title text,
  p_prompt text,
  p_response text,
  p_tokens integer default 0,
  p_save boolean default true
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
  v_plan text;
  v_limit integer;
  v_used integer;
  v_conv_id bigint := null;
begin
  v_user_id := (select auth.uid());
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  if p_workflow_id is null or char_length(trim(p_workflow_id)) = 0 or char_length(p_workflow_id) > 80 then
    raise exception 'Invalid workflow identifier' using errcode = '22023';
  end if;

  if p_title is null or char_length(trim(p_title)) = 0 then
    raise exception 'Invalid conversation title' using errcode = '22023';
  end if;

  select plan into v_plan
  from public.profiles
  where id = v_user_id;

  if v_plan is null then
    raise exception 'User profile not found' using errcode = 'P0002';
  end if;

  v_limit := case v_plan
    when 'plus' then 100
    when 'pro' then 500
    when 'business' then 2000
    else 15
  end;

  update public.profiles
  set ai_credits_used = ai_credits_used + 1
  where id = v_user_id
    and ai_credits_used < v_limit
  returning ai_credits_used into v_used;

  if v_used is null then
    raise exception 'Monthly AI usage limit reached for plan %', v_plan
      using errcode = 'P0001';
  end if;

  if p_save then
    insert into public.ai_conversations (user_id, workflow_id, title, prompt, response, tokens_used)
    values (
      v_user_id,
      trim(p_workflow_id),
      left(trim(p_title), 200),
      left(coalesce(p_prompt, ''), 4000),
      left(coalesce(p_response, ''), 32000),
      greatest(0, coalesce(p_tokens, 0))
    )
    returning id into v_conv_id;
  end if;

  return jsonb_build_object(
    'credits_used', v_used,
    'limit', v_limit,
    'plan', v_plan,
    'conversation_id', v_conv_id
  );
end;
$$;

-- 6. Sync BMI Calculator into public.tools for Admin Tools management
insert into public.tools (slug, name, category, short_description, formula, is_active, is_featured)
values (
  'bmi-calculator',
  'BMI Calculator',
  'Math',
  'Calculate Body Mass Index, WHO classification, healthy weight range, and BMI Prime.',
  'BMI = kg / m²',
  true,
  true
)
on conflict (slug) do nothing;

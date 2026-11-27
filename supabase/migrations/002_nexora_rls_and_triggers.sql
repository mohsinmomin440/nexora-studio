-- =============================================================================
-- 002_nexora_rls_and_triggers.sql
-- Triggers, private admin helper, Row Level Security (RLS) policies, and
-- role/plan tamper protection for NEXORA.
-- =============================================================================

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- Admin check helper (checks profiles.role via owner lookup, never user_metadata)
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

grant execute on function private.is_admin() to authenticated;

-- Updated_at trigger helper
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Protect sensitive profile columns (role, plan, ai_credits_used) from client-side tampering
create or replace function private.protect_profile_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if new.role is distinct from old.role
       or new.plan is distinct from old.plan
       or new.ai_credits_used is distinct from old.ai_credits_used then
      raise exception 'Permission denied: cannot modify protected account attributes'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

create trigger profiles_protect_columns
  before update on public.profiles
  for each row execute function private.protect_profile_columns();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function private.set_updated_at();

create trigger tasks_set_updated_at
  before update on public.tasks
  for each row execute function private.set_updated_at();

create trigger notes_set_updated_at
  before update on public.notes
  for each row execute function private.set_updated_at();

create trigger tools_set_updated_at
  before update on public.tools
  for each row execute function private.set_updated_at();

create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function private.set_updated_at();

create trigger subscriptions_set_updated_at
  before update on public.subscriptions
  for each row execute function private.set_updated_at();

-- Auto-create profile, free subscription, and welcome notification on user signup
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  extracted_name text;
begin
  extracted_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    split_part(coalesce(new.email, ''), '@', 1)
  );

  insert into public.profiles (id, email, full_name, role, plan)
  values (new.id, coalesce(new.email, ''), extracted_name, 'user', 'free')
  on conflict (id) do nothing;

  insert into public.subscriptions (user_id, plan, status, billing_cycle, verified_payment)
  values (new.id, 'free', 'active', 'monthly', false)
  on conflict (user_id) do nothing;

  insert into public.notifications (user_id, title, body, kind, action_href)
  values (
    new.id,
    'Welcome to NEXORA',
    'Your personal workspace, saved tools, and dashboard are ready. Explore tools or create your first project.',
    'success',
    '/dashboard/projects'
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- Enable Row Level Security on all public tables
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.tasks enable row level security;
alter table public.notes enable row level security;
alter table public.saved_tools enable row level security;
alter table public.tool_usage enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.tools enable row level security;
alter table public.articles enable row level security;
alter table public.feedback enable row level security;
alter table public.subscriptions enable row level security;
alter table public.notifications enable row level security;

-- 1. Profiles policies
create policy "profiles_select_own_or_admin" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id or (select private.is_admin()));

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- 2. Projects policies
create policy "projects_select_own" on public.projects
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "projects_insert_own" on public.projects
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "projects_update_own" on public.projects
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "projects_delete_own" on public.projects
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 3. Tasks policies
create policy "tasks_select_own" on public.tasks
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "tasks_insert_own" on public.tasks
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "tasks_update_own" on public.tasks
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "tasks_delete_own" on public.tasks
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 4. Notes policies
create policy "notes_select_own" on public.notes
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "notes_insert_own" on public.notes
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "notes_update_own" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "notes_delete_own" on public.notes
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 5. Saved Tools policies
create policy "saved_tools_select_own" on public.saved_tools
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "saved_tools_insert_own" on public.saved_tools
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "saved_tools_delete_own" on public.saved_tools
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 6. Tool Usage policies
create policy "tool_usage_select_own_or_admin" on public.tool_usage
  for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "tool_usage_insert_anon_or_auth" on public.tool_usage
  for insert to anon, authenticated
  with check (user_id is null or (select auth.uid()) = user_id);

-- 7. AI Conversations policies
create policy "ai_conversations_select_own_or_admin" on public.ai_conversations
  for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "ai_conversations_insert_own" on public.ai_conversations
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "ai_conversations_delete_own" on public.ai_conversations
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 8. Tools Catalog policies
create policy "tools_select_active_or_admin" on public.tools
  for select to anon, authenticated
  using (is_active = true or (select private.is_admin()));

create policy "tools_admin_insert" on public.tools
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "tools_admin_update" on public.tools
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "tools_admin_delete" on public.tools
  for delete to authenticated
  using ((select private.is_admin()));

-- 9. Articles policies
create policy "articles_select_published_or_admin" on public.articles
  for select to anon, authenticated
  using (published = true or (select private.is_admin()));

create policy "articles_admin_insert" on public.articles
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "articles_admin_update" on public.articles
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "articles_admin_delete" on public.articles
  for delete to authenticated
  using ((select private.is_admin()));

-- 10. Feedback policies
create policy "feedback_insert_public" on public.feedback
  for insert to anon, authenticated
  with check (
    status = 'new'
    and (user_id is null or (select auth.uid()) = user_id)
  );

create policy "feedback_select_own_or_admin" on public.feedback
  for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "feedback_admin_update" on public.feedback
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- 11. Subscriptions policies
create policy "subscriptions_select_own_or_admin" on public.subscriptions
  for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "subscriptions_admin_update" on public.subscriptions
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- 12. Notifications policies
create policy "notifications_select_own" on public.notifications
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "notifications_update_own" on public.notifications
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "notifications_delete_own" on public.notifications
  for delete to authenticated
  using ((select auth.uid()) = user_id);

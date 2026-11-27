-- =============================================================================
-- 005_nexora_rpc_security_fix.sql
-- Move SECURITY DEFINER RPC bodies into non-exposed `private` schema and replace
-- `public.*` RPC entrypoints with SECURITY INVOKER wrappers restricted to
-- `authenticated` callers (resolves Supabase security lints 0028 & 0029).
-- =============================================================================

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
      p_workflow_id,
      left(trim(p_title), 200),
      p_prompt,
      p_response,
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

revoke all on function private.consume_ai_credit_impl(text, text, text, text, integer, boolean) from public, anon;
grant execute on function private.consume_ai_credit_impl(text, text, text, text, integer, boolean) to authenticated;

create or replace function public.consume_ai_credit(
  p_workflow_id text,
  p_title text,
  p_prompt text,
  p_response text,
  p_tokens integer default 0,
  p_save boolean default true
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
begin
  return private.consume_ai_credit_impl(
    p_workflow_id,
    p_title,
    p_prompt,
    p_response,
    p_tokens,
    p_save
  );
end;
$$;

revoke all on function public.consume_ai_credit(text, text, text, text, integer, boolean) from public, anon;
grant execute on function public.consume_ai_credit(text, text, text, text, integer, boolean) to authenticated;

create or replace function private.admin_update_user_account_impl(
  p_target_user_id uuid,
  p_role text,
  p_plan text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not (select private.is_admin()) then
    raise exception 'Forbidden: admin role required' using errcode = '42501';
  end if;

  if p_role not in ('user', 'admin') then
    raise exception 'Invalid role' using errcode = '22023';
  end if;

  if p_plan not in ('free', 'plus', 'pro', 'business') then
    raise exception 'Invalid plan' using errcode = '22023';
  end if;

  if p_target_user_id = (select auth.uid()) and p_role <> 'admin' then
    raise exception 'Admins cannot remove their own admin role' using errcode = '22023';
  end if;

  update public.profiles
  set role = p_role,
      plan = p_plan
  where id = p_target_user_id;

  update public.subscriptions
  set plan = p_plan
  where user_id = p_target_user_id;
end;
$$;

revoke all on function private.admin_update_user_account_impl(uuid, text, text) from public, anon;
grant execute on function private.admin_update_user_account_impl(uuid, text, text) to authenticated;

create or replace function public.admin_update_user_account(
  p_target_user_id uuid,
  p_role text,
  p_plan text
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  perform private.admin_update_user_account_impl(p_target_user_id, p_role, p_plan);
end;
$$;

revoke all on function public.admin_update_user_account(uuid, text, text) from public, anon;
grant execute on function public.admin_update_user_account(uuid, text, text) to authenticated;

create or replace function private.admin_update_subscription_impl(
  p_sub_id bigint,
  p_plan text,
  p_status text,
  p_billing_cycle text,
  p_verified_payment boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
begin
  if not (select private.is_admin()) then
    raise exception 'Forbidden: admin role required' using errcode = '42501';
  end if;

  if p_plan not in ('free', 'plus', 'pro', 'business') then
    raise exception 'Invalid plan' using errcode = '22023';
  end if;

  if p_status not in ('active', 'trialing', 'past_due', 'canceled') then
    raise exception 'Invalid subscription status' using errcode = '22023';
  end if;

  if p_billing_cycle not in ('monthly', 'yearly') then
    raise exception 'Invalid billing cycle' using errcode = '22023';
  end if;

  update public.subscriptions
  set plan = p_plan,
      status = p_status,
      billing_cycle = p_billing_cycle,
      verified_payment = p_verified_payment
  where id = p_sub_id
  returning user_id into v_user_id;

  if v_user_id is not null then
    update public.profiles
    set plan = p_plan
    where id = v_user_id;
  end if;
end;
$$;

revoke all on function private.admin_update_subscription_impl(bigint, text, text, text, boolean) from public, anon;
grant execute on function private.admin_update_subscription_impl(bigint, text, text, text, boolean) to authenticated;

create or replace function public.admin_update_subscription(
  p_sub_id bigint,
  p_plan text,
  p_status text,
  p_billing_cycle text,
  p_verified_payment boolean
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  perform private.admin_update_subscription_impl(
    p_sub_id,
    p_plan,
    p_status,
    p_billing_cycle,
    p_verified_payment
  );
end;
$$;

revoke all on function public.admin_update_subscription(bigint, text, text, text, boolean) from public, anon;
grant execute on function public.admin_update_subscription(bigint, text, text, text, boolean) to authenticated;

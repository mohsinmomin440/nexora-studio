-- =============================================================================
-- 001_nexora_schema.sql
-- Core NEXORA PostgreSQL tables, constraints, and indexes.
-- Follows Supabase Postgres best practices (bigint identity PKs, timestamptz,
-- indexed foreign keys, explicit check constraints).
-- =============================================================================

-- 1. User Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  full_name text not null default '',
  avatar_url text not null default '',
  bio text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  plan text not null default 'free' check (plan in ('free', 'plus', 'pro', 'business')),
  ai_credits_used integer not null default 0 check (ai_credits_used >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Projects
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 140),
  description text not null default '',
  status text not null default 'active' check (status in ('idea', 'active', 'paused', 'completed')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  due_date date,
  progress integer not null default 0 check (progress between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_user_id_created_idx
  on public.projects (user_id, created_at desc);

-- 3. Tasks
create table if not exists public.tasks (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id bigint references public.projects(id) on delete set null,
  title text not null check (char_length(trim(title)) between 1 and 200),
  notes text not null default '',
  is_completed boolean not null default false,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  due_date date,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_user_id_due_idx
  on public.tasks (user_id, is_completed, due_date);
create index if not exists tasks_project_id_idx
  on public.tasks (project_id);

-- 4. Notes
create table if not exists public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id bigint references public.projects(id) on delete set null,
  title text not null check (char_length(trim(title)) between 1 and 160),
  content text not null default '',
  is_pinned boolean not null default false,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists notes_user_id_pinned_idx
  on public.notes (user_id, is_pinned desc, updated_at desc);
create index if not exists notes_project_id_idx
  on public.notes (project_id);

-- 5. Saved Tools
create table if not exists public.saved_tools (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  tool_slug text not null,
  tool_name text not null,
  category text not null,
  created_at timestamptz not null default now(),
  unique (user_id, tool_slug)
);

create index if not exists saved_tools_user_id_idx
  on public.saved_tools (user_id, created_at desc);

-- 6. Tool Usage Telemetry
create table if not exists public.tool_usage (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  tool_slug text not null,
  action_type text not null default 'visit',
  created_at timestamptz not null default now()
);

create index if not exists tool_usage_user_id_idx
  on public.tool_usage (user_id, created_at desc);
create index if not exists tool_usage_slug_idx
  on public.tool_usage (tool_slug, created_at desc);

-- 7. AI Conversations (Phase 4 AI Studio)
create table if not exists public.ai_conversations (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  workflow_id text not null,
  title text not null check (char_length(trim(title)) between 1 and 200),
  prompt text not null,
  response text not null,
  tokens_used integer not null default 0 check (tokens_used >= 0),
  created_at timestamptz not null default now()
);

create index if not exists ai_conversations_user_id_idx
  on public.ai_conversations (user_id, created_at desc);

-- 8. Managed Tools Catalog (Phase 5 Admin Tools Management)
create table if not exists public.tools (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  category text not null,
  short_description text not null,
  formula text not null default '',
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Articles (Knowledge Hub)
create table if not exists public.articles (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null check (char_length(trim(title)) between 1 and 200),
  category text not null,
  excerpt text not null,
  content text not null,
  read_time text not null default '5 min read',
  featured boolean not null default false,
  published boolean not null default false,
  author_id uuid references auth.users(id) on delete set null,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_published_cat_idx
  on public.articles (published, category, created_at desc);
create index if not exists articles_author_id_idx
  on public.articles (author_id);

-- 10. Feedback & Contact Submissions
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  name text not null check (char_length(trim(name)) between 2 and 80),
  email text not null check (char_length(trim(email)) between 3 and 120),
  category text not null check (char_length(trim(category)) between 2 and 60),
  subject text not null check (char_length(trim(subject)) between 4 and 140),
  message text not null check (char_length(trim(message)) between 12 and 2000),
  source text not null default 'contact_page',
  status text not null default 'new' check (status in ('new', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

create index if not exists feedback_user_id_idx
  on public.feedback (user_id);
create index if not exists feedback_status_created_idx
  on public.feedback (status, created_at desc);

-- 11. Subscriptions
create table if not exists public.subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'plus', 'pro', 'business')),
  status text not null default 'active' check (status in ('active', 'trialing', 'past_due', 'canceled')),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('monthly', 'yearly')),
  verified_payment boolean not null default false,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 12. Notifications
create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  kind text not null default 'info' check (kind in ('info', 'success', 'warning', 'system')),
  is_read boolean not null default false,
  action_href text,
  created_at timestamptz not null default now()
);

create index if not exists notifications_user_id_read_idx
  on public.notifications (user_id, is_read, created_at desc);

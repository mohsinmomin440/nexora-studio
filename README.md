# NEXORA — Beyond Ideas. Beyond Limits.

NEXORA is a full-stack digital ecosystem bringing precision utility tools, server-secured AI creative workflows, personal productivity workspaces, innovation labs, knowledge guides, and an admin control center together in a responsive glassmorphic interface.

## Technology Stack

- **Frontend:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS v4, Custom CSS Tokens (`src/styles/tokens.css`), Framer Motion, Lucide React, Recharts, `next-themes`
- **Backend & Database:** Supabase (PostgreSQL 17, Auth, Storage, Row Level Security), Next.js Route Handlers & Server Actions, Next.js 16 `proxy.ts`
- **Validation & Forms:** Zod + React Hook Form

## Environment Setup

1. Copy `.env.example` to `.env.local` (already configured for the provisioned `nexora` Supabase project locally):

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=NEXORA

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# AI Studio (Phase 4 - Server-side only; add at least one to enable live AI generation)
AI_PROVIDER=gemini
GEMINI_API_KEY=
OPENAI_API_KEY=
```

2. Run database migrations (located in `supabase/migrations/`):
   - `001_nexora_schema.sql`: Core 12 tables, constraints, and indexes
   - `002_nexora_rls_and_triggers.sql`: RLS policies, `private.is_admin()`, profile tamper protection, signup trigger
   - `003_nexora_storage_and_seed.sql`: `avatars` storage bucket RLS + seeded tools & articles
   - `004_nexora_rpc_helpers.sql`: Atomic AI credit consumption + Admin account/subscription RPCs
   - `005_nexora_rpc_security_fix.sql`: Moves `SECURITY DEFINER` RPC bodies into non-exposed `private` schema with `SECURITY INVOKER` wrappers in `public`

3. Install & run locally on Windows/macOS/Linux:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Promoting an Admin User

Newly registered users always default to `role = 'user'`. To grant admin access to your account for `/admin/*`, run this SQL in your Supabase SQL Editor:

```sql
update public.profiles
set role = 'admin'
where email = 'your-email@domain.com';
```

## Verification & Production Build

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket (ensure `.env.local` stays untracked).
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and your server-only `GEMINI_API_KEY` or `OPENAI_API_KEY` in **Project Settings → Environment Variables**.
4. Configure your deployed domain inside **Supabase → Authentication → URL Configuration** (`Site URL` + `Redirect URLs` including `https://your-domain.com/auth/callback`).

## Implemented Phases

- **Phase 1:** Project structure, dark/light glassmorphism design tokens, custom 3D `N` SVG logo, sticky glass navbar, homepage sections, error boundaries, and 404 page.
- **Phase 2:** `/explore`, `/tools` & `/tools/[slug]` (15 functional tools), `/knowledge` & `/knowledge/[slug]` (8 original guides), `/about`, and `/contact` (`POST /api/contact`).
- **Phase 3:** Live Supabase project (`nexora`), 5 SQL migrations with RLS, `@supabase/ssr` + `proxy.ts`, Auth (`/login`, `/register`, `/forgot-password`, `/reset-password`), `/workspace`, `/projects`, and `/dashboard/*` with Recharts analytics and Storage avatar upload.
- **Phase 4:** `/ai-studio` with 9 workflows, `POST /api/ai` server key isolation, Zod validation, rate limiting, and atomic plan quota enforcement.
- **Phase 5:** `/labs` (Beta interactive sandboxes + early access), `/pricing` (4 transparent plans), and protected `/admin/*` (`/admin`, `/admin/users`, `/admin/tools`, `/admin/articles`, `/admin/feedback`, `/admin/subscriptions`, `/admin/settings`).
- **Phase 6:** Dynamic `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, accessibility landmarks, and deployment docs.

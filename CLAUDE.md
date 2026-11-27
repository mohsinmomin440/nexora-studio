# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**NEXORA** — A full-stack digital ecosystem built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Supabase. Features a glassmorphic UI with dark/light themes.

### Technology Stack
- **Frontend:** Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching), React 19, TypeScript, Tailwind CSS v4, Custom CSS Tokens (`src/styles/tokens.css`), Framer Motion, Lucide React, Recharts, `next-themes`
- **Backend & Database:** Supabase (PostgreSQL 17, Auth, Storage, Row Level Security), Next.js Route Handlers & Server Actions, Next.js 16 `proxy.ts` middleware
- **Validation & Forms:** Zod + React Hook Form
- **AI:** Server-side AI with Gemini/OpenAI, rate limiting, plan-based quota enforcement

### Route Structure (App Router with Route Groups)
```
src/app/
├── (marketing)/          # Public marketing pages
│   ├── page.tsx          # Homepage
│   ├── tools/            # 15 functional tools directory
│   ├── knowledge/        # 8 knowledge guides
│   ├── explore/          # Interactive exploration page
│   ├── about/, contact/  # Static pages
│   ├── ai-studio/        # 9 AI workflows
│   ├── labs/             # Beta interactive sandboxes
│   └── pricing/          # 4 transparent plans
├── (auth)/               # Auth pages (login, register, forgot/reset password)
├── auth/                 # Auth API routes (callback, signout)
├── dashboard/            # Protected dashboard (projects, tasks, notes, saved tools)
├── workspace/            # Personal workspace hub
├── admin/                # Protected admin panel (users, tools, articles, feedback, subscriptions, settings)
├── api/                  # API routes (contact, ai)
├── layout.tsx            # Root layout with fonts, theme provider, metadata
├── globals.css           # Tailwind v4 + CSS tokens + glassmorphism utilities
├── loading/error/not-found/global-error.tsx  # Error boundaries
└── sitemap.ts, robots.ts, opengraph-image.tsx  # SEO
```

### Key Directories
```
src/
├── components/
│   ├── ui/               # Base UI components (Button, GlassCard, Container, Badge, motion primitives)
│   ├── layout/           # AmbientBackdrop, Footer
│   ├── navigation/       # Navbar, ThemeToggle
│   ├── brand/            # NexoraLogo, NexoraHeroEmblem
│   └── sections/         # Homepage sections (Hero, Categories, Featured Tools, etc.)
├── features/
│   ├── tools/            # 15 tools: types, catalog, calculators, text-tools, implementations, tool-renderer
│   ├── knowledge/        # Articles hub with types and data
│   ├── ai/               # Workflows, server-provider, client components
│   ├── projects/         # Dashboard: queries, actions, managers (projects, tasks, notes, saved tools, notifications, AI history)
│   ├── accounts/         # Auth forms, profile settings
│   ├── admin/            # Admin queries, actions, components
│   ├── contact/          # Contact form
│   ├── explore/          # Explore page client
│   ├── pricing/          # Pricing client
│   └── labs/             # Labs interactive components
├── hooks/
│   ├── use-auth-user.ts  # Client-side auth state
│   └── use-mounted.ts    # SSR hydration guard
├── lib/
│   ├── supabase/         # client.ts (browser), server.ts (server), proxy.ts (middleware), env.ts (env validation)
│   ├── validations/      # Zod schemas (auth, contact, workspace, ai)
│   ├── utils/            # cn (classname merge), rate-limit
│   └── constants/        # Site config, homepage data
├── types/
│   ├── database.ts       # Supabase generated types (12 tables + RPCs)
│   └── navigation.ts     # Navigation types
├── proxy.ts              # Next.js 16 middleware for Supabase auth refresh
└── styles/tokens.css     # CSS custom properties for glassmorphism design system
```

### Database Schema (12 Tables)
Defined in `supabase/migrations/001_nexora_schema.sql`:
1. **profiles** — 1:1 with auth.users (role, plan, ai_credits_used)
2. **projects** — User projects with status, priority, progress
3. **tasks** — Tasks linked to projects
4. **notes** — Notes with tags, pinning, project linking
5. **saved_tools** — User-saved tools from catalog
6. **tool_usage** — Telemetry
7. **ai_conversations** — AI Studio history
8. **tools** — Admin-managed tool catalog
9. **articles** — Knowledge hub articles
10. **feedback** — Contact/feedback submissions
11. **subscriptions** — Billing plans
12. **notifications** — User notifications

Migrations also include RLS policies, storage bucket, seeded data, RPC helpers (`consume_ai_credit`, admin update functions), and security fixes.

### Authentication Flow
- **Server Components:** `src/lib/supabase/server.ts` — `createClient()`, `getAuthenticatedContext()`, `requireAuthenticatedContext()`, `requireAdminContext()`
- **Client Components:** `src/lib/supabase/client.ts` — `createClient()` for browser
- **Middleware:** `src/proxy.ts` + `src/lib/supabase/proxy.ts` — Session refresh, protected route guards (`/dashboard`, `/workspace`, `/projects`, `/admin`), auth entry redirects (`/login`, `/register`)
- **Auth Routes:** `/auth/callback` (PKCE), `/auth/signout`
- **Hook:** `src/hooks/use-auth-user.ts` — Client-side auth state sync

### AI Studio (`/ai-studio`, `POST /api/ai`)
- 9 workflows defined in `src/features/ai/workflows.ts` (Writing, Content Ideas, Email, Business Bio, Social, Planner, Brainstorm, Web Copy, Summarizer)
- Server-side provider in `src/features/ai/server-provider.ts` (Gemini/OpenAI)
- Zod validation (`src/lib/validations/ai.ts`)
- Rate limiting: 10 req/min per user (`src/lib/utils/rate-limit.ts`)
- Plan-based quotas: free=15, plus=100, pro=500, business=2000/month
- Atomic credit consumption via `consume_ai_credit` RPC

### Admin Panel (`/admin/*`)
- Requires `role = 'admin'` in profiles table
- Promote user: `update public.profiles set role = 'admin' where email = '...';`
- Managers: Users, Tools, Articles, Feedback, Subscriptions, Settings

### CSS Design System (Glassmorphism)
Defined in `src/styles/tokens.css` and `src/app/globals.css`:
- CSS custom properties: `--nexora-bg`, `--nexora-bg-secondary`, `--nexora-text`, `--nexora-muted`, `--nexora-accent`, `--nexora-cyan`, `--nexora-border`, `--nexora-bg-glass`, `--nexora-bg-glass-strong`, `--nexora-glass-sheen`, `--nexora-shadow-*`, `--nexora-grid-line`, `--nexora-highlight`
- Tailwind utilities: `.glass-panel`, `.glass-panel-strong`, `.glass-sheen`, `.glass-pill`, `.nexora-grid-bg`, `.text-gradient-nexora`, `.text-gradient-accent`
- Fonts: Space Grotesk (display), Inter (sans), JetBrains Mono (mono) via `next/font/google`

## Common Development Commands

```bash
# Install dependencies
npm install

# Development server (Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint
npm run lint

# Type check
npx tsc --noEmit

# Generate Supabase types (after migrations)
npx next typegen

# Full verification pipeline
npx next typegen && npx tsc --noEmit && npm run lint && npm run build && npm run start
```

## Environment Variables (`.env.local`)

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=NEXORA

# Supabase (required)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# AI Studio (server-side only, at least one required for live AI)
AI_PROVIDER=gemini
GEMINI_API_KEY=
OPENAI_API_KEY=
```

## Database Migrations

Run in order via Supabase CLI or SQL Editor:
1. `001_nexora_schema.sql` — Core tables, constraints, indexes
2. `002_nexora_rls_and_triggers.sql` — RLS policies, `private.is_admin()`, profile tamper protection, signup trigger
3. `003_nexora_storage_and_seed.sql` — `avatars` storage bucket RLS + seeded tools & articles
4. `004_nexora_rpc_helpers.sql` — Atomic AI credit consumption + Admin account/subscription RPCs
5. `005_nexora_rpc_security_fix.sql` — Moves `SECURITY DEFINER` RPC bodies into non-exposed `private` schema with `SECURITY INVOKER` wrappers in `public`

## Key Patterns & Conventions

### Server Components First
- Use Server Components by default; add `'use client'` only when needed (interactivity, hooks, browser APIs)
- Data fetching in Server Components via `src/lib/supabase/server.ts` helpers
- Client components for: Navbar, ThemeToggle, forms, tool implementations, dashboard managers

### Supabase Client Usage
```typescript
// Server Component / Route Handler / Server Action
import { createClient } from '@/lib/supabase/server';
const supabase = await createClient();

// Client Component
import { createClient } from '@/lib/supabase/client';
const supabase = createClient();

// Middleware / proxy.ts
import { updateSession } from '@/lib/supabase/proxy';
```

### Authentication Guards
```typescript
// Server Component: require auth
const { user, profile } = await requireAuthenticatedContext();

// Server Component: require admin
const { user, profile, isAdmin } = await requireAdminContext();

// Middleware: handled automatically by proxy.ts for protected prefixes
```

### Validation
- Zod schemas in `src/lib/validations/`
- Use `.safeParse()` and return typed errors in API routes

### Glassmorphism Components
```tsx
import { GlassCard } from '@/components/ui/glass-card';
import { Button, ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';
// Utility classes: glass-panel, glass-panel-strong, glass-pill, nexora-grid-bg
```

### Adding a New Tool
1. Add type to `src/features/tools/types.ts`
2. Add calculator/logic to `src/features/tools/lib/calculators.ts` or `text-tools.ts`
3. Add implementation component in `src/features/tools/components/implementations/`
4. Register in `src/features/tools/data/catalog.ts`
5. Add route: `src/app/(marketing)/tools/[slug]/page.tsx`

### Adding an AI Workflow
1. Add to `AI_WORKFLOWS` array in `src/features/ai/workflows.ts`
2. Ensure server provider supports it in `src/features/ai/server-provider.ts`

### Deploying to Vercel
1. Push to Git (keep `.env.local` untracked)
2. Import in Vercel
3. Add env vars in Project Settings → Environment Variables
4. Configure Supabase Auth URLs: Site URL + Redirect URLs including `https://your-domain.com/auth/callback`

## Important Notes

- **Next.js 16** — Uses Turbopack, Cache Components, Partial Prefetching. Read `node_modules/next/dist/docs/` for breaking changes.
- **No Edge Runtime** — Uses default Node.js runtime (Fluid Compute) for all routes; streaming works without `runtime = 'edge'`.
- **Supabase SSR** — Uses `@supabase/ssr` with cookie-based session management via `proxy.ts` middleware.
- **Type Safety** — Database types generated from Supabase schema; run `npx next typegen` after migrations.
- **No Tests Configured** — Project does not currently have a test runner configured.
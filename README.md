# NEXORA — Beyond Ideas. Beyond Limits.

**Live Production App:** [https://nexora-hub-io.vercel.app](https://nexora-hub-io.vercel.app)

NEXORA is a full-stack digital ecosystem combining 16 instant browser utilities (including finance, math, BMI health analysis, Pomodoro focus cycles, QR codes, and cryptographic password generation), 9 server-secured AI creative workflows, a Supabase-backed workspace, innovation labs, knowledge guides, and a role-protected admin panel inside a responsive glassmorphic interface.

---

## Preview

### Homepage & Floating Bottom Capsule Dock
![NEXORA Homepage Preview](docs/screenshots/homepage-hero.png)

### 16+ Digital Tools Directory
![NEXORA Tools Directory Preview](docs/screenshots/tools-directory.png)

### Interactive BMI Calculator (Metric & Imperial + WHO Spectrum)
![NEXORA BMI Calculator Preview](docs/screenshots/bmi-calculator.png)

### Server-Secured AI Studio
![NEXORA AI Studio Preview](docs/screenshots/ai-studio.png)

---

## Key Features

- **Glassmorphic Navigation & Motion:** Floating bottom capsule navigation dock with active circular indicator and minimal top utility bar (`ThemeToggle`, `Login`, `Get Started`), scroll progress bar, smooth `AnimatePresence` transitions, and `prefers-reduced-motion` support.
- **16 Instant Tools (No Login Required):** Percentage, Average, Unit Converter, **BMI Calculator** (Metric/Imperial, WHO spectrum, healthy range, BMI Prime, Ponderal Index), EMI, GST, Simple/Compound Interest, Profit Margin, Pomodoro Timer, Word Counter, Case Converter, QR Code Generator, Password Generator (`CSPRNG`), Discount, and Pricing Calculators.
- **AI Studio:** 9 structured workflows backed by `POST /api/ai` with Zod validation, prompt sanitization, sliding-window rate limiting, concurrency locking against parallel quota races, and PostgreSQL history.
- **User Workspace & Admin Center:** Authenticated `/workspace`, `/projects`, `/dashboard/*`, and `/admin/*` views powered by Next.js 16 SSR/PPR (`cacheComponents: true`) and Supabase Row Level Security.
- **Security Hardening:** Strict redirect sanitization (`sanitizeRedirectPath`), bounded JSON parsing (`readBoundedJson`), trusted IP resolution, CSP + HSTS security headers, database triggers protecting `profiles` (`role`, `plan`, `ai_credits_used`, `id`, `email`), and `SECURITY INVOKER` RPC wrappers.

---

## Technology Stack

- **Frontend:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS v4, Custom CSS Tokens ([src/styles/tokens.css](src/styles/tokens.css)), Framer Motion, Lucide React, Recharts, `next-themes`
- **Backend & Database:** Supabase (PostgreSQL 17, Auth, Storage, RLS policies), Next.js Route Handlers & Server Actions, Next.js 16 `src/proxy.ts`
- **Testing & Quality:** Vitest (`@testing-library/react`, `happy-dom`), Playwright E2E, ESLint, TypeScript `tsc --noEmit`

---

## Environment Setup

1. Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=NEXORA

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# AI Studio (Server-side only)
AI_PROVIDER=gemini
GEMINI_API_KEY=
OPENAI_API_KEY=

# Optional Distributed Rate Limiting (Upstash Redis)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

2. Apply database migrations in `supabase/migrations/` in order:
   - `001_nexora_schema.sql`: Core 12 tables, constraints, and indexes
   - `002_nexora_rls_and_triggers.sql`: RLS policies, `private.is_admin()`, profile protection, signup trigger
   - `003_nexora_storage_and_seed.sql`: `avatars` storage bucket RLS + baseline tools & knowledge articles
   - `004_nexora_rpc_helpers.sql`: Atomic AI credit consumption & admin RPC helpers
   - `005_nexora_rpc_security_fix.sql`: `private.*` `SECURITY DEFINER` bodies + `public.*` `SECURITY INVOKER` wrappers
   - `006_nexora_security_hardening.sql`: Column protection, cross-tenant `project_id` RLS, DB CHECK constraints, RPC argument validation, and `bmi-calculator` catalog seed

3. Install dependencies and run locally:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npx next typegen
npm run typecheck
npm run lint
npm test
npx playwright test --project=chromium
npm run build
```

---

## Deploying to Vercel

1. Set `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `GEMINI_API_KEY` / `OPENAI_API_KEY` in **Vercel Project Settings → Environment Variables**.
2. Set **Site URL** (`https://your-domain`) and **Redirect URLs** (`https://your-domain/auth/callback`) in **Supabase → Authentication → URL Configuration**.
3. Deploy via `vercel deploy --prod` or connect the Git repository for automatic deployments.

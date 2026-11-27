-- =============================================================================
-- 003_nexora_storage_and_seed.sql
-- Configures avatars Storage bucket with folder-scoped RLS (INSERT+SELECT+UPDATE)
-- and seeds baseline public tools and published knowledge articles.
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  2097152,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do nothing;

create policy "avatars_public_select" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'avatars');

create policy "avatars_user_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "avatars_user_update" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "avatars_user_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- Seed 15 baseline tools into public.tools
insert into public.tools (slug, name, category, short_description, formula, is_active, is_featured)
values
  ('percentage-calculator', 'Percentage Calculator', 'Math', 'Solve percentage of value, ratio share, and percentage change instantly.', '(Part / Whole) × 100', true, false),
  ('average-calculator', 'Average Calculator', 'Math', 'Compute mean, median, mode, min, max, range, and sum from any number list.', 'x̄ = (Σx) / n', true, false),
  ('unit-converter', 'Unit Converter', 'Math', 'Convert length, weight, temperature, digital storage, speed, and time.', 'Value × (BaseFrom / BaseTo)', true, false),
  ('emi-calculator', 'EMI Calculator', 'Finance', 'Estimate monthly loan installments, total interest payable, and total cost.', 'P × r × (1+r)^n / ((1+r)^n - 1)', true, true),
  ('gst-calculator', 'GST Calculator', 'Finance', 'Add or extract GST with automatic CGST and SGST tax splits.', 'GST = Base × (Rate / 100)', true, false),
  ('simple-interest-calculator', 'Simple Interest Calculator', 'Finance', 'Compute linear interest accrual and total maturity value across years or months.', 'SI = (P × R × T) / 100', true, false),
  ('compound-interest-calculator', 'Compound Interest Calculator', 'Finance', 'Model compounding returns across daily, monthly, quarterly, or annual intervals.', 'A = P(1 + r/n)^(nt)', true, true),
  ('profit-margin-calculator', 'Profit Margin Calculator', 'Finance', 'Analyze gross profit, net margin percentage, and cost markup side by side.', 'Margin = ((Rev - Cost) / Rev) × 100', true, false),
  ('pomodoro-timer', 'Pomodoro Timer', 'Productivity', 'Run customizable deep-work focus blocks with short and long break cycles.', '25m Focus / 5m Reset', true, true),
  ('word-counter', 'Word Counter', 'Productivity', 'Measure words, characters, sentences, reading time, and top keywords live.', 'Read Time ≈ Words / 200 wpm', true, false),
  ('case-converter', 'Case Converter', 'Productivity', 'Transform text between UPPER, lower, Title, Sentence, camel, snake, and kebab cases.', 'String → Normalized Case', true, false),
  ('qr-code-generator', 'QR Code Generator', 'Technology', 'Generate crisp scannable SVG and PNG QR codes locally in your browser.', 'ISO/IEC 18004 Matrix', true, true),
  ('password-generator', 'Password Generator', 'Technology', 'Create cryptographically random passwords using Web Crypto entropy.', 'Entropy = L × log₂(Pool)', true, true),
  ('discount-calculator', 'Discount Calculator', 'Business', 'Compute final sale price, stacked discounts, optional tax, and total savings.', 'Final = Price × (1 - d₁) × (1 - d₂)', true, false),
  ('pricing-calculator', 'Pricing Calculator', 'Business', 'Set optimal selling prices from unit cost, target margin or markup, and overhead.', 'Price = Cost / (1 - Margin)', true, true)
on conflict (slug) do nothing;

-- Seed 8 baseline published Knowledge articles
insert into public.articles (slug, title, category, excerpt, content, read_time, featured, published, tags)
values
  (
    'designing-calm-digital-workspaces',
    'Designing Calm Digital Workspaces with Translucent Depth',
    'Innovation',
    'How intentional hierarchy, disciplined contrast, and subtle glass surfaces reduce cognitive friction in complex software.',
    'Modern productivity applications often overload users with competing banners, dense tables, and opaque containers that hide spatial relationships. Translucent glass layers restore clear hierarchy when paired with disciplined spacing and restrained ambient color.',
    '6 min read',
    true,
    true,
    array['Glassmorphism', 'UI Systems', 'Design']
  ),
  (
    'server-first-ai-architecture',
    'Building Secure Server-First AI Workflows in Modern Web Apps',
    'Artificial Intelligence',
    'Why API key isolation, Zod input validation, and rate limiting belong at the server boundary from day one.',
    'Client-side calls to third-party generative endpoints expose secret keys inside network inspectors and bundled JavaScript. Every production AI feature should route requests through authenticated Next.js Route Handlers or Server Actions.',
    '8 min read',
    true,
    true,
    array['AI Studio', 'Security', 'Next.js']
  ),
  (
    'compound-leverage-micro-tools',
    'The Compound Leverage of Deterministic Micro-Tools',
    'Productivity',
    'Why fast, zero-friction calculators and text utilities save hours every week when integrated directly beside your notes.',
    'Checking loan amortization, computing a margin target, formatting text identifiers, or generating a QR code often sends builders into ad-heavy search results. Consolidating deterministic utilities inside one fast, login-free directory eliminates friction.',
    '5 min read',
    true,
    true,
    array['Tools', 'Focus', 'Execution']
  ),
  (
    'margin-vs-markup-pricing-clarity',
    'Margin vs. Markup: Pricing Foundations for Digital Builders',
    'Business',
    'Understand the mathematical distinction between gross margin and markup so product pricing never erodes profitability.',
    'Markup expresses profit as a percentage of unit cost, whereas gross margin expresses profit as a percentage of final selling price. Using Price = Cost / (1 - Target Margin) guarantees your revenue retains the intended contribution.',
    '6 min read',
    false,
    true,
    array['Pricing', 'Finance', 'Strategy']
  ),
  (
    'cryptographic-entropy-and-password-hygiene',
    'Understanding Cryptographic Entropy in Modern Password Design',
    'Technology',
    'How Web Crypto CSPRNG randomness and character-pool size work together to resist brute-force guessing.',
    'Standard pseudo-random number generators like Math.random() are designed for simulations and UI animations, not security-sensitive tokens. Browser password utilities should always draw from window.crypto.getRandomValues().',
    '5 min read',
    false,
    true,
    array['Security', 'CSPRNG', 'Technology']
  ),
  (
    'structuring-deep-work-with-pomodoro-cycles',
    'Structuring Deep Work with Adaptive Focus Cycles',
    'Productivity',
    'How intentional 25-to-50 minute timeboxing reduces context switching and builds sustainable daily output.',
    'High-leverage creative and engineering tasks require uninterrupted ramp-up time. Framing work in bounded sprint intervals lowers procrastination while making breaks deliberate rather than reactive.',
    '4 min read',
    false,
    true,
    array['Pomodoro', 'Time Management', 'Habits']
  ),
  (
    'step-by-step-compound-growth-modeling',
    'Tutorial: Modeling Compound Growth & Effective Annual Yield',
    'Tutorials',
    'A practical walkthrough on comparing nominal interest rates across monthly, quarterly, and annual compounding.',
    'Two financial instruments advertising an 8% nominal rate can deliver different outcomes depending on compounding frequency. Try entering different compounding frequencies inside the NEXORA Compound Interest Calculator.',
    '6 min read',
    false,
    true,
    array['Tutorial', 'Compound Interest', 'Math']
  ),
  (
    'digital-fluency-for-modern-creators',
    'Core Digital Skills for Builders in an AI-Assisted Era',
    'Digital Skills',
    'Why analytical literacy, clear prompting, quantitative modeling, and systems thinking amplify AI leverage.',
    'Generative tools accelerate drafting and exploration, yet quantitative accuracy, architectural boundaries, and domain judgment still rely on clear human reasoning.',
    '7 min read',
    false,
    true,
    array['Digital Skills', 'AI', 'Systems Thinking']
  )
on conflict (slug) do nothing;

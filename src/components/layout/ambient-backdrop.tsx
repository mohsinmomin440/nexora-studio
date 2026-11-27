/**
 * Layered atmospheric backdrop providing vibrant violet, electric-blue, and cyan light forms
 * behind frosted glass panels so backdrop-filter blur produces visible optical refraction.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="nexora-grid-bg absolute inset-0 opacity-75" />

      {/* Top-right hero luminous prism orb (violet -> electric blue -> cyan) */}
      <div className="animate-nexora-float absolute -top-24 right-[-6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(117,101,219,0.48),rgba(59,130,246,0.28)_45%,rgba(34,197,232,0.18)_70%,transparent_80%)] blur-3xl dark:bg-[radial-gradient(circle_at_35%_35%,rgba(117,101,219,0.52),rgba(59,130,246,0.32)_45%,rgba(34,197,232,0.22)_70%,transparent_80%)]" />

      {/* Upper-left ambient violet glow behind hero headline & ecosystem cards */}
      <div className="animate-nexora-float-reverse absolute top-16 -left-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(104,87,213,0.30),rgba(34,197,232,0.12)_58%,transparent_75%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(117,101,219,0.34),rgba(34,197,232,0.14)_58%,transparent_75%)]" />

      {/* Mid-canvas diagonal cyan + violet light ribbon passing behind cards */}
      <div className="absolute top-[36%] left-1/2 h-[420px] w-[920px] -translate-x-1/2 -rotate-6 rounded-full bg-[linear-gradient(90deg,rgba(117,101,219,0.26),rgba(59,130,246,0.22),rgba(34,197,232,0.28))] blur-[90px] dark:bg-[linear-gradient(90deg,rgba(117,101,219,0.30),rgba(59,130,246,0.24),rgba(34,197,232,0.30))]" />

      {/* Lower-left cyan luminescence */}
      <div className="animate-nexora-float absolute bottom-[10%] -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(19,175,207,0.28),rgba(104,87,213,0.14)_55%,transparent_75%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(34,197,232,0.32),rgba(117,101,219,0.16)_55%,transparent_75%)]" />

      {/* Lower-right violet luminescence */}
      <div className="animate-nexora-float-reverse absolute -bottom-24 right-[8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(117,101,219,0.30),rgba(34,197,232,0.16)_55%,transparent_76%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(117,101,219,0.34),rgba(34,197,232,0.18)_55%,transparent_76%)]" />
    </div>
  );
}

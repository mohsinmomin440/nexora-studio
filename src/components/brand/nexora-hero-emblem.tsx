"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Layers, Sparkles } from "lucide-react";

/**
 * Layered 3D glassmorphic and metallic geometric N centerpiece for the Hero section.
 * Renders immediately visible (no hidden opacity-0 mount state) with optical refractions
 * through stacked frosted panes.
 */
export function NexoraHeroEmblem() {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();

  const orbViolet = `${uid}-orb-v`;
  const orbCyan = `${uid}-orb-c`;
  const slabGlass = `${uid}-slab`;
  const pillarLeft = `${uid}-p-left`;
  const pillarRight = `${uid}-p-right`;
  const prismBridge = `${uid}-prism`;
  const rimGrad = `${uid}-rim`;

  return (
    <div className="relative mx-auto flex w-full max-w-[470px] items-center justify-center py-8 sm:py-10">
      {/* Vivid glowing refractive orbs passing behind the frosted glass stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-6 h-56 w-56 rounded-full bg-[#7565DB]/45 blur-3xl dark:bg-[#7565DB]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 h-56 w-56 rounded-full bg-[#22C5E8]/40 blur-3xl dark:bg-[#22C5E8]/48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-12 rounded-full bg-blue-500/25 blur-2xl"
      />

      {/* Tilted back frosted glass plate */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [-5, 6, -5], rotate: [-8, -6, -8] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute h-[290px] w-[290px] -rotate-6 rounded-[36px] sm:h-[346px] sm:w-[346px]"
      />

      {/* Counter-tilted mid frosted glass plate */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [4, -4, 4], rotate: [5, 7, 5] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute h-[284px] w-[284px] rotate-6 rounded-[36px] opacity-85 sm:h-[338px] sm:w-[338px]"
      />

      {/* Front primary glass showcase */}
      <div className="glass-panel-strong relative flex h-[306px] w-[306px] items-center justify-center rounded-[38px] p-6 shadow-[var(--nexora-shadow-glow)] sm:h-[358px] sm:w-[358px]">
        {/* Specular diagonal sheen */}
        <div
          aria-hidden="true"
          className="glass-sheen pointer-events-none absolute inset-0 rounded-[38px]"
        />
        {/* Top optical glass edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--nexora-highlight)] to-transparent"
        />

        {/* Architectural geometric SVG monolith */}
        <motion.svg
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="NEXORA 3D Glassmorphic Geometric N Monogram"
          animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-full w-full drop-shadow-[0_24px_38px_rgba(10,16,32,0.34)]"
        >
          <defs>
            <radialGradient id={orbViolet} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(106 106) rotate(45) scale(120)">
              <stop stopColor="#7565DB" stopOpacity="0.55" />
              <stop offset="1" stopColor="#7565DB" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={orbCyan} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(218 214) rotate(45) scale(115)">
              <stop stopColor="#22C5E8" stopOpacity="0.5" />
              <stop offset="1" stopColor="#22C5E8" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={slabGlass} x1="48" y1="36" x2="272" y2="284" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#7565DB" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#22C5E8" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id={pillarLeft} x1="76" y1="62" x2="122" y2="256" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EDE9FF" />
              <stop offset="32%" stopColor="#9B8DF7" />
              <stop offset="72%" stopColor="#6857D5" />
              <stop offset="100%" stopColor="#3B2E9E" />
            </linearGradient>

            <linearGradient id={pillarRight} x1="198" y1="62" x2="244" y2="256" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#CFF8FF" />
              <stop offset="40%" stopColor="#22C5E8" />
              <stop offset="80%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>

            <linearGradient id={prismBridge} x1="82" y1="76" x2="238" y2="244" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4BCFF" stopOpacity="0.92" />
              <stop offset="48%" stopColor="#4F7DFF" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#22C5E8" stopOpacity="0.94" />
            </linearGradient>

            <linearGradient id={rimGrad} x1="56" y1="48" x2="264" y2="272" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#7565DB" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#22C5E8" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Ambient inner refractions */}
          <circle cx="110" cy="108" r="105" fill={`url(#${orbViolet})`} />
          <circle cx="216" cy="214" r="100" fill={`url(#${orbCyan})`} />

          {/* Precision orbital ring */}
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="44"
            transform="rotate(-24 160 160)"
            stroke={`url(#${rimGrad})`}
            strokeOpacity="0.72"
            strokeWidth="1.3"
            strokeDasharray="5 6"
          />

          {/* Inner frosted diamond capsule */}
          <rect
            x="56"
            y="56"
            width="208"
            height="208"
            rx="38"
            fill={`url(#${slabGlass})`}
            stroke={`url(#${rimGrad})`}
            strokeWidth="1.4"
          />

          {/* 3D Extruded Shadow Planes */}
          <path d="M94 248V94L126 75V229L94 248Z" fill="#090F20" fillOpacity="0.34" />
          <path d="M204 248V94L236 75V229L204 248Z" fill="#090F20" fillOpacity="0.34" />

          {/* Left Metallic Pillar */}
          <path d="M84 244V90L118 70V224L84 244Z" fill={`url(#${pillarLeft})`} />
          <path d="M118 70L130 77V231L118 224V70Z" fill="#3B2F9E" fillOpacity="0.75" />
          <path d="M84 90L118 70L130 77" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.2" />

          {/* Right Metallic Pillar */}
          <path d="M192 250V96L226 76V230L192 250Z" fill={`url(#${pillarRight})`} />
          <path d="M226 76L238 83V237L226 230V76Z" fill="#155E75" fillOpacity="0.68" />
          <path d="M192 96L226 76L238 83" stroke="#FFFFFF" strokeOpacity="0.82" strokeWidth="1.2" />

          {/* Diagonal Glass Bridge */}
          <path d="M84 90L118 70L238 230L204 250L84 90Z" fill={`url(#${prismBridge})`} />
          <path d="M84 90L118 70L238 230L204 250L84 90Z" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.3" />
          <path d="M102 80L221 239" stroke="#ECFEFF" strokeOpacity="0.82" strokeWidth="1.6" strokeLinecap="round" />

          <circle cx="118" cy="70" r="3.2" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="204" cy="250" r="3.2" fill="#22C5E8" fillOpacity="0.95" />
        </motion.svg>

        {/* Floating frosted glass telemetry chips */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-3, 4, -3] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="glass-pill absolute -top-3.5 left-1 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] sm:-left-7"
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--nexora-accent)]" aria-hidden="true" />
          <span>AI Studio</span>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [4, -4, 4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="glass-pill absolute top-11 right-1 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] sm:-right-8"
        >
          <Cpu className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
          <span>15+ Digital Tools</span>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-2, 4, -2] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="glass-pill absolute -bottom-3.5 right-6 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-[var(--nexora-text)] sm:right-8"
        >
          <Layers className="h-3.5 w-3.5 text-[var(--nexora-cyan)]" aria-hidden="true" />
          <span>Unified Workspace</span>
        </motion.div>
      </div>
    </div>
  );
}

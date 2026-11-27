import { useId } from "react";
import { cn } from "@/lib/utils/cn";

interface NexoraLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 30, text: "text-base", tracking: "tracking-[0.16em]" },
  md: { icon: 36, text: "text-lg", tracking: "tracking-[0.18em]" },
  lg: { icon: 44, text: "text-2xl", tracking: "tracking-[0.18em]" },
} as const;

/**
 * Custom geometric letter N logo mark with 3D glassmorphic and metallic facets.
 * Uses React useId() so multiple renders on the same page keep unique SVG gradient IDs.
 */
export function NexoraLogo({
  size = "md",
  showWordmark = true,
  showTagline = false,
  className,
}: NexoraLogoProps) {
  const uid = useId().replace(/:/g, "");
  const spec = SIZE_MAP[size];

  const shellGrad = `${uid}-shell`;
  const leftMetal = `${uid}-left`;
  const rightMetal = `${uid}-right`;
  const glassDiag = `${uid}-diag`;
  const edgeGlow = `${uid}-edge`;

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width={spec.icon}
        height={spec.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_6px_16px_rgba(117,101,219,0.28)]"
      >
        <defs>
          <linearGradient id={shellGrad} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B2644" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#111A2E" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0A1020" stopOpacity="1" />
          </linearGradient>

          <linearGradient id={leftMetal} x1="14" y1="14" x2="26" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E1FF" />
            <stop offset="35%" stopColor="#8F80F0" />
            <stop offset="100%" stopColor="#4F40B8" />
          </linearGradient>

          <linearGradient id={rightMetal} x1="38" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8F3FF" />
            <stop offset="45%" stopColor="#22C5E8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id={glassDiag} x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A698FA" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#3B82F6" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#22C5E8" stopOpacity="0.94" />
          </linearGradient>

          <linearGradient id={edgeGlow} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7565DB" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#22C5E8" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Glass housing */}
        <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${shellGrad})`} />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="15.25"
          stroke={`url(#${edgeGlow})`}
          strokeWidth="1.5"
        />

        {/* Subtle inner metallic frame */}
        <path
          d="M12 10H52"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Back depth bevel for 3D glass thickness */}
        <path
          d="M19 48.5V19.5L26 15.5V44.5L19 48.5Z"
          fill="#0B1328"
          fillOpacity="0.6"
        />
        <path
          d="M42 48.5V19.5L49 15.5V44.5L42 48.5Z"
          fill="#0B1328"
          fillOpacity="0.6"
        />

        {/* Left metallic pillar */}
        <path
          d="M15.5 49.5V18.5L23.5 14V45L15.5 49.5Z"
          fill={`url(#${leftMetal})`}
        />
        <path
          d="M15.5 18.5L23.5 14V45"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />

        {/* Right metallic pillar */}
        <path
          d="M40.5 50V19L48.5 14.5V45.5L40.5 50Z"
          fill={`url(#${rightMetal})`}
        />
        <path
          d="M40.5 19L48.5 14.5V45.5"
          stroke="#FFFFFF"
          strokeOpacity="0.52"
          strokeWidth="0.9"
        />

        {/* Translucent 3D diagonal glass prism */}
        <path
          d="M15.5 18.5L23.5 14L48.5 45.5L40.5 50L15.5 18.5Z"
          fill={`url(#${glassDiag})`}
        />
        <path
          d="M15.5 18.5L23.5 14L48.5 45.5L40.5 50L15.5 18.5Z"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Specular refraction ridge */}
        <path
          d="M19.8 16.5L44.2 47.4"
          stroke="#E0F7FF"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold text-[var(--nexora-text)]",
              spec.text,
              spec.tracking
            )}
          >
            NEXORA
          </span>
          {showTagline && (
            <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[var(--nexora-muted)] uppercase">
              Beyond Ideas. Beyond Limits.
            </span>
          )}
        </span>
      )}
    </span>
  );
}

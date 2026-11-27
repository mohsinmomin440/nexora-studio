import { NexoraLogo } from "@/components/brand/nexora-logo";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <div className="animate-pulse">
        <NexoraLogo size="lg" showWordmark={false} />
      </div>
      <p className="text-sm font-medium text-[var(--nexora-muted)]">
        Loading NEXORA...
      </p>
    </div>
  );
}

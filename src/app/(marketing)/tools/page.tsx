import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ToolsDirectoryClient } from "@/features/tools/components/tools-directory-client";
import { getAllTools } from "@/features/tools/data/catalog";

export const metadata: Metadata = {
  title: "Digital Tools Directory",
  description:
    "15+ fast, accurate digital calculators, timers, converters, QR generators, and security tools ready without login.",
};

export default function ToolsPage() {
  const tools = getAllTools();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-10 max-w-3xl">
          <Badge variant="cyan">NEXORA Tools</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-5xl">
            Digital tools built for{" "}
            <span className="text-gradient-accent">speed and precision.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--nexora-muted)] sm:text-lg">
            Every calculator, converter, timer, and generator runs instantly in your browser with validated inputs, transparent formulas, and zero login barriers.
          </p>
        </div>

        <ToolsDirectoryClient tools={tools} />
      </Container>
    </div>
  );
}

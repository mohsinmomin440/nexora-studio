import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ToolsDirectoryClient } from "@/features/tools/components/tools-directory-client";
import { getAllTools } from "@/features/tools/data/catalog";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Tools Directory",
  description:
    "16+ fast, accurate digital calculators, timers, converters, QR generators, and security tools ready without login.",
  path: "/tools",
});

export default function ToolsPage() {
  const tools = getAllTools();

  return (
    <div className="py-6 sm:py-10">
      <Container>
        <div className="mb-6 max-w-2xl">
          <Badge variant="cyan">NEXORA Tools</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--nexora-text)] sm:text-4xl">
            Digital tools for{" "}
            <span className="text-gradient-accent">speed and precision.</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--nexora-muted)] sm:text-base">
            16 instant calculators, converters, timers, and generators—validated locally with zero sign-in.
          </p>
        </div>

        <ToolsDirectoryClient tools={tools} />
      </Container>
    </div>
  );
}

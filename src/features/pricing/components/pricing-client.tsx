"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Info, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils/cn";

interface PlanDefinition {
  id: "free" | "plus" | "pro" | "business";
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  highlight?: boolean;
  features: string[];
}

const PLANS: PlanDefinition[] = [
  {
    id: "free",
    name: "FREE",
    tagline: "Essential tools and personal workspace",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "All 15+ digital tools without login",
      "Browse all Knowledge Hub guides",
      "15 AI Studio generations / month",
      "Personal workspace (Projects, Tasks, Notes)",
    ],
  },
  {
    id: "plus",
    name: "PLUS",
    tagline: "Higher limits for active daily creators",
    monthlyPrice: 12,
    yearlyPrice: 10,
    features: [
      "Everything in FREE",
      "100 AI Studio generations / month",
      "Extended saved projects & workspace notes",
      "Priority access to Labs experiments",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    tagline: "Advanced AI workflows & power productivity",
    monthlyPrice: 29,
    yearlyPrice: 24,
    highlight: true,
    features: [
      "Everything in PLUS",
      "500 AI Studio generations / month",
      "Advanced AI workflows & longer history",
      "Deep workspace exports & priority support",
    ],
  },
  {
    id: "business",
    name: "BUSINESS",
    tagline: "Team collaboration and shared initiatives",
    monthlyPrice: 69,
    yearlyPrice: 56,
    features: [
      "Everything in PRO",
      "2,000 AI Studio generations / month",
      "Shared team projects & collaborative workspace",
      "Dedicated organization controls & audit visibility",
    ],
  },
];

export function PricingClient() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="space-y-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Billing interval preview"
          className="glass-pill inline-flex rounded-xl p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={billing === "monthly"}
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-lg px-4 py-1.5 text-xs font-medium cursor-pointer transition-all",
              billing === "monthly"
                ? "bg-[var(--nexora-accent)] text-white"
                : "text-[var(--nexora-muted)]"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={billing === "yearly"}
            onClick={() => setBilling("yearly")}
            className={cn(
              "rounded-lg px-4 py-1.5 text-xs font-medium cursor-pointer transition-all",
              billing === "yearly"
                ? "bg-[var(--nexora-accent)] text-white"
                : "text-[var(--nexora-muted)]"
            )}
          >
            Yearly (Save ~18%)
          </button>
        </div>

        <Badge variant="default">
          All new accounts start on FREE automatically
        </Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => {
          const price =
            billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;

          return (
            <GlassCard
              key={plan.id}
              variant={plan.highlight ? "strong" : "interactive"}
              className={cn(
                "flex flex-col justify-between",
                plan.highlight &&
                  "border-[var(--nexora-cyan)]/45 shadow-[var(--nexora-shadow-glow)]"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[var(--nexora-text)]">
                    {plan.name}
                  </h2>
                  {plan.highlight && (
                    <Badge variant="cyan">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Recommended
                    </Badge>
                  )}
                </div>

                <p className="mt-2 text-xs text-[var(--nexora-muted)]">
                  {plan.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold text-[var(--nexora-text)]">
                    ${price}
                  </span>
                  <span className="text-xs text-[var(--nexora-muted)]">
                    / month
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--nexora-text)]/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--nexora-cyan)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                {plan.id === "free" ? (
                  <ButtonLink
                    href="/register"
                    variant="glass"
                    size="md"
                    className="w-full"
                  >
                    Start Free Account
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    href={`/contact?subject=${encodeURIComponent(`NEXORA ${plan.name} Plan Inquiry`)}`}
                    variant={plan.highlight ? "primary" : "glass"}
                    size="md"
                    className="w-full"
                  >
                    Request {plan.name} Access
                  </ButtonLink>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard variant="default">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--nexora-cyan)]" aria-hidden="true" />
          <div className="space-y-1 text-sm text-[var(--nexora-muted)]">
            <p className="font-semibold text-[var(--nexora-text)]">
              Transparent Payment & Subscription Policy
            </p>
            <p>
              NEXORA does not simulate paid billing or mark subscriptions as paid without verified checkout confirmation. Subscription records live securely in Supabase (<code className="font-mono text-xs">public.subscriptions</code>) and can be managed by verified admins or connected to Stripe/LemonSqueezy webhooks when payment credentials are configured.{" "}
              <Link href="/contact" className="text-[var(--nexora-cyan)] hover:underline">
                Contact us for team onboarding →
              </Link>
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

import type { Metadata } from "next";
import { RegisterForm } from "@/features/accounts/components/auth-forms";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Create Account",
  description:
    "Create a NEXORA account to manage projects, tasks, notes, and saved tools.",
  path: "/register",
  noIndex: true,
});

export default function RegisterPage() {
  return <RegisterForm />;
}

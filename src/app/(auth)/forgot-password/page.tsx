import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/accounts/components/auth-forms";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Forgot Password",
  description: "Request a password recovery email for your NEXORA account.",
  path: "/forgot-password",
  noIndex: true,
});

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

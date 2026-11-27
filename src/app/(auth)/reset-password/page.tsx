import type { Metadata } from "next";
import { ResetPasswordForm } from "@/features/accounts/components/auth-forms";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Reset Password",
  description: "Set a new password for your NEXORA account.",
  path: "/reset-password",
  noIndex: true,
});

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}

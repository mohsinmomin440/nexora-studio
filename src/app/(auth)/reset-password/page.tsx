import type { Metadata } from "next";
import { ResetPasswordForm } from "@/features/accounts/components/auth-forms";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your NEXORA account.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}

import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/accounts/components/auth-forms";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Request a password recovery email for your NEXORA account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

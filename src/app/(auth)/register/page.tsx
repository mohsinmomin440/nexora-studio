import type { Metadata } from "next";
import { RegisterForm } from "@/features/accounts/components/auth-forms";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a NEXORA account to manage projects, tasks, notes, and saved tools.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}

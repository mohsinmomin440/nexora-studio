"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import {
  ToolField,
  ToolInput,
  ToolSelect,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import {
  CONTACT_CATEGORIES,
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

type SubmissionState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "setup"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "General Inquiry",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmission({ status: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        setupRequired?: boolean;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "success",
          message:
            data.message || "Your message has been submitted successfully.",
        });
        reset();
        return;
      }

      if (data.setupRequired) {
        setSubmission({
          status: "setup",
          message:
            data.message ||
            "Database credentials are not configured yet.",
        });
        return;
      }

      setSubmission({
        status: "error",
        message: data.message || "Submission failed. Please check your inputs.",
      });
    } catch {
      setSubmission({
        status: "error",
        message: "Network error while sending message. Please try again.",
      });
    }
  };

  return (
    <GlassCard variant="strong" padding="lg">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <ToolField id="contact-name" label="Full Name" error={errors.name?.message}>
            <ToolInput
              id="contact-name"
              placeholder="Your name"
              autoComplete="name"
              {...register("name")}
            />
          </ToolField>

          <ToolField id="contact-email" label="Email Address" error={errors.email?.message}>
            <ToolInput
              id="contact-email"
              type="email"
              placeholder="you@domain.com"
              autoComplete="email"
              {...register("email")}
            />
          </ToolField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ToolField
            id="contact-category"
            label="Topic"
            error={errors.category?.message}
          >
            <ToolSelect id="contact-category" {...register("category")}>
              {CONTACT_CATEGORIES.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-[var(--nexora-bg-secondary)]"
                >
                  {category}
                </option>
              ))}
            </ToolSelect>
          </ToolField>

          <ToolField
            id="contact-subject"
            label="Subject"
            error={errors.subject?.message}
          >
            <ToolInput
              id="contact-subject"
              placeholder="Brief summary of your inquiry"
              {...register("subject")}
            />
          </ToolField>
        </div>

        <ToolField
          id="contact-message"
          label="Message"
          error={errors.message?.message}
        >
          <ToolTextarea
            id="contact-message"
            rows={5}
            placeholder="Share your feedback, feature request, or question..."
            {...register("message")}
          />
        </ToolField>

        {submission.status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submission.message}</span>
          </div>
        )}

        {submission.status === "setup" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-amber-400/40 bg-amber-400/12 p-3.5 text-sm text-amber-800 dark:text-amber-200"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submission.message}</span>
          </div>
        )}

        {submission.status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-sm text-rose-600 dark:text-rose-300"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submission.message}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-[var(--nexora-muted)]">
            Validated client-side and server-side before database persistence.
          </p>
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </>
            )}
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}

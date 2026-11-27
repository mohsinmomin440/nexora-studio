import { z } from "zod";

export const CONTACT_CATEGORIES = [
  "General Inquiry",
  "Product Feedback",
  "Tool Suggestion",
  "Bug Report",
  "Partnership",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email cannot exceed 120 characters."),
  category: z.enum(CONTACT_CATEGORIES),
  subject: z
    .string()
    .trim()
    .min(4, "Subject must be at least 4 characters.")
    .max(140, "Subject cannot exceed 140 characters."),
  message: z
    .string()
    .trim()
    .min(12, "Message must be at least 12 characters.")
    .max(2000, "Message cannot exceed 2,000 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

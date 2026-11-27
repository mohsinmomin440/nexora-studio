import { z } from "zod";

export const adminIdSchema = z.number().int().positive();

export const adminToolSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  name: z.string().trim().min(2).max(100),
  category: z.string().trim().min(2).max(40),
  shortDescription: z.string().trim().min(10).max(300),
  formula: z.string().trim().max(120).default(""),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

export const adminArticleSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(4).max(200),
  category: z.string().trim().min(2).max(50),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(20000),
  readTime: z.string().trim().min(2).max(30).default("5 min read"),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  tags: z.array(z.string().trim().min(1).max(30)).max(10).default([]),
});

export const adminUserUpdateSchema = z.object({
  targetUserId: z.string().uuid(),
  role: z.enum(["user", "admin"]),
  plan: z.enum(["free", "plus", "pro", "business"]),
});

export const adminSubscriptionUpdateSchema = z.object({
  subscriptionId: z.coerce.number().int().positive(),
  plan: z.enum(["free", "plus", "pro", "business"]),
  status: z.enum(["active", "trialing", "past_due", "canceled"]),
  billingCycle: z.enum(["monthly", "yearly"]),
  verifiedPayment: z.boolean(),
});

export const adminFeedbackStatusSchema = z.object({
  feedbackId: z.coerce.number().int().positive(),
  status: z.enum(["new", "reviewed", "resolved"]),
});

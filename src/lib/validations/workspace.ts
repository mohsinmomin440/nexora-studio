import { z } from "zod";

export const PROJECT_STATUSES = ["idea", "active", "paused", "completed"] as const;
export const PRIORITIES = ["low", "medium", "high"] as const;

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Project title is required.")
    .max(140, "Title cannot exceed 140 characters."),
  description: z
    .string()
    .trim()
    .max(1000, "Description cannot exceed 1,000 characters.")
    .default(""),
  status: z.enum(PROJECT_STATUSES).default("active"),
  priority: z.enum(PRIORITIES).default("medium"),
  dueDate: z.string().trim().optional().nullable(),
  progress: z.coerce.number().int().min(0).max(100).default(0),
});

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required.")
    .max(200, "Task title cannot exceed 200 characters."),
  notes: z.string().trim().max(1000).default(""),
  priority: z.enum(PRIORITIES).default("medium"),
  projectId: z.coerce.number().int().positive().optional().nullable(),
  dueDate: z.string().trim().optional().nullable(),
});

export const noteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Note title is required.")
    .max(160, "Title cannot exceed 160 characters."),
  content: z
    .string()
    .trim()
    .max(10000, "Note cannot exceed 10,000 characters.")
    .default(""),
  projectId: z.coerce.number().int().positive().optional().nullable(),
  isPinned: z.boolean().default(false),
  tags: z.array(z.string().trim().min(1).max(32)).max(10).default([]),
});

export const profileUpdateSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),
  bio: z
    .string()
    .trim()
    .max(400, "Bio cannot exceed 400 characters.")
    .default(""),
  avatarUrl: z
    .string()
    .trim()
    .max(500)
    .default("")
    .refine(
      (val) => !val || val.startsWith("https://") || val.startsWith("http://"),
      "Avatar URL must be a valid HTTP(S) URL."
    ),
});

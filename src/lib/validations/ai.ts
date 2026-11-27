import { z } from "zod";
import { AI_WORKFLOWS } from "@/features/ai/workflows";

const workflowIds = AI_WORKFLOWS.map((w) => w.id) as [string, ...string[]];

export const AI_TONES = [
  "Professional",
  "Concise",
  "Creative",
  "Technical",
  "Persuasive",
] as const;

export const aiGenerateSchema = z.object({
  workflowId: z.enum(workflowIds),
  prompt: z
    .string()
    .trim()
    .min(5, "Prompt must be at least 5 characters.")
    .max(6000, "Prompt cannot exceed 6,000 characters."),
  tone: z.enum(AI_TONES).default("Professional"),
  saveToHistory: z.boolean().default(true),
});

export type AiGenerateInput = z.infer<typeof aiGenerateSchema>;

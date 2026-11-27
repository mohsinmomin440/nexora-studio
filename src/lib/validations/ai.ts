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

export const MAX_AI_PROMPT_LENGTH = 4000;

export const aiGenerateSchema = z.object({
  workflowId: z.enum(workflowIds),
  prompt: z
    .string()
    .trim()
    .min(5, "Prompt must be at least 5 characters.")
    .max(MAX_AI_PROMPT_LENGTH, `Prompt cannot exceed ${MAX_AI_PROMPT_LENGTH.toLocaleString()} characters.`),
  tone: z.enum(AI_TONES).default("Professional"),
  saveToHistory: z.boolean().default(true),
});

export type AiGenerateInput = z.infer<typeof aiGenerateSchema>;

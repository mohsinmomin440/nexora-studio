import { NextResponse } from "next/server";
import {
  generateAiCompletion,
  getAiProviderStatus,
} from "@/features/ai/server-provider";
import { getAiWorkflowById, PLAN_AI_LIMITS } from "@/features/ai/workflows";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { formatSafeDatabaseError } from "@/lib/supabase/errors";
import { createClient } from "@/lib/supabase/server";
import {
  acquireConcurrencyLock,
  checkRateLimit,
  releaseConcurrencyLock,
} from "@/lib/utils/rate-limit";
import { readBoundedJson } from "@/lib/utils/security";
import {
  aiGenerateSchema,
  MAX_AI_PROMPT_LENGTH,
} from "@/lib/validations/ai";

const MAX_AI_BODY_BYTES = 32_768;

export async function POST(request: Request) {
  const jsonResult = await readBoundedJson(request, MAX_AI_BODY_BYTES);
  if (!jsonResult.ok) {
    return NextResponse.json(
      { ok: false, message: jsonResult.message },
      { status: jsonResult.status }
    );
  }

  const parsed = aiGenerateSchema.safeParse(jsonResult.data);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid AI request.",
      },
      { status: 400 }
    );
  }

  // Sanitize prompt while preserving newlines/tabs; strip unsafe control characters
  const sanitizedPrompt = parsed.data.prompt
    .replace(/\r\n?/g, "\n")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim()
    .slice(0, MAX_AI_PROMPT_LENGTH);

  if (sanitizedPrompt.length < 5) {
    return NextResponse.json(
      {
        ok: false,
        message: "Prompt must contain at least 5 valid characters.",
      },
      { status: 400 }
    );
  }

  if (!getSupabasePublicEnv().isConfigured) {
    return NextResponse.json(
      {
        ok: false,
        setupRequired: true,
        message: "Supabase is not configured yet.",
      },
      { status: 503 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      {
        ok: false,
        authRequired: true,
        message: "Please sign in to run AI Studio workflows.",
      },
      { status: 401 }
    );
  }

  const rate = await checkRateLimit(`ai:${user.id}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Rate limit reached. Try again in ${rate.retryAfterSeconds}s.`,
      },
      { status: 429 }
    );
  }

  const providerStatus = getAiProviderStatus();
  if (!providerStatus.configured) {
    return NextResponse.json(
      {
        ok: false,
        setupRequired: true,
        message:
          "No AI provider key is configured on the server yet. Add GEMINI_API_KEY or OPENAI_API_KEY in .env.local and restart the server to enable live AI generation.",
      },
      { status: 503 }
    );
  }

  const workflow = getAiWorkflowById(parsed.data.workflowId);
  if (!workflow) {
    return NextResponse.json(
      { ok: false, message: "Unknown workflow selected." },
      { status: 400 }
    );
  }

  // Serialize per-user requests so concurrent bursts cannot bypass monthly quota
  const lockKey = `ai:${user.id}`;
  const lockAcquired = await acquireConcurrencyLock(lockKey, 35);
  if (!lockAcquired) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "An AI request is already running for your account. Please wait a moment and try again.",
      },
      { status: 429 }
    );
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, ai_credits_used")
      .eq("id", user.id)
      .maybeSingle();

    const plan = profile?.plan ?? "free";
    const used = profile?.ai_credits_used ?? 0;
    const limit = PLAN_AI_LIMITS[plan] ?? 15;

    if (used >= limit) {
      return NextResponse.json(
        {
          ok: false,
          quotaExceeded: true,
          message: `Monthly AI limit reached (${used}/${limit} on ${plan.toUpperCase()} plan).`,
        },
        { status: 429 }
      );
    }

    const completion = await generateAiCompletion({
      systemInstruction: workflow.systemInstruction,
      prompt: sanitizedPrompt,
      tone: parsed.data.tone,
    });

    const title = `${workflow.shortLabel}: ${sanitizedPrompt.slice(0, 60)}`;
    const { data: rpcData, error: rpcError } = await supabase.rpc(
      "consume_ai_credit",
      {
        p_workflow_id: workflow.id,
        p_title: title,
        p_prompt: sanitizedPrompt,
        p_response: completion.text,
        p_tokens: completion.tokensUsed,
        p_save: parsed.data.saveToHistory,
      }
    );

    if (rpcError) {
      const isQuotaError =
        rpcError.code === "P0001" ||
        rpcError.message.toLowerCase().includes("usage limit");
      return NextResponse.json(
        {
          ok: false,
          quotaExceeded: isQuotaError,
          message: formatSafeDatabaseError(
            rpcError,
            "Unable to record AI generation."
          ),
        },
        { status: isQuotaError ? 429 : 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      response: completion.text,
      tokensUsed: completion.tokensUsed,
      provider: completion.provider,
      quota: rpcData,
    });
  } catch (err) {
    console.error("AI generation failed:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to complete AI generation from the configured provider. Check your API key and quota.",
      },
      { status: 502 }
    );
  } finally {
    await releaseConcurrencyLock(lockKey);
  }
}

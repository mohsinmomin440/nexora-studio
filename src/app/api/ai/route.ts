import { NextResponse } from "next/server";
import {
  generateAiCompletion,
  getAiProviderStatus,
} from "@/features/ai/server-provider";
import { getAiWorkflowById, PLAN_AI_LIMITS } from "@/features/ai/workflows";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { aiGenerateSchema } from "@/lib/validations/ai";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = aiGenerateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid AI request.",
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

  const rate = checkRateLimit(`ai:${user.id}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Rate limit reached. Try again in ${rate.retryAfterSeconds}s.`,
      },
      { status: 429 }
    );
  }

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

  try {
    const completion = await generateAiCompletion({
      systemInstruction: workflow.systemInstruction,
      prompt: parsed.data.prompt,
      tone: parsed.data.tone,
    });

    const title = `${workflow.shortLabel}: ${parsed.data.prompt.slice(0, 60)}`;
    const { data: rpcData, error: rpcError } = await supabase.rpc(
      "consume_ai_credit",
      {
        p_workflow_id: workflow.id,
        p_title: title,
        p_prompt: parsed.data.prompt,
        p_response: completion.text,
        p_tokens: completion.tokensUsed,
        p_save: parsed.data.saveToHistory,
      }
    );

    if (rpcError) {
      return NextResponse.json(
        { ok: false, message: rpcError.message },
        { status: 400 }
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
  }
}

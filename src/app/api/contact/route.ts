import { NextResponse } from "next/server";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { getClientIp, readBoundedJson } from "@/lib/utils/security";
import { contactSchema } from "@/lib/validations/contact";

const MAX_CONTACT_BODY_BYTES = 16_384;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = await checkRateLimit(`contact:${ip}`, 5, 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many requests. Please try again in ${rate.retryAfterSeconds}s.`,
      },
      { status: 429 }
    );
  }

  const jsonResult = await readBoundedJson(request, MAX_CONTACT_BODY_BYTES);
  if (!jsonResult.ok) {
    return NextResponse.json(
      { ok: false, message: jsonResult.message },
      { status: jsonResult.status }
    );
  }

  const parsed = contactSchema.safeParse(jsonResult.data);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { isConfigured } = getSupabasePublicEnv();
  if (!isConfigured) {
    return NextResponse.json(
      {
        ok: false,
        setupRequired: true,
        message:
          "Supabase environment variables are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase.from("feedback").insert({
      user_id: user?.id ?? null,
      name: parsed.data.name,
      email: parsed.data.email,
      category: parsed.data.category,
      subject: parsed.data.subject,
      message: parsed.data.message,
      source: "contact_page",
      status: "new",
    });

    if (error) {
      console.error("Contact submission insert error:", error.code, error.message);
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to store your message right now. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Message received and stored securely in Supabase. Thank you for reaching out to NEXORA.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unexpected server error while processing your submission.",
      },
      { status: 500 }
    );
  }
}

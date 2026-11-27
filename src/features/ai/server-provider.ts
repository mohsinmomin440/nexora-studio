export type ConfiguredAiProvider = "gemini" | "openai" | null;

export function getAiProviderStatus(): {
  configured: boolean;
  provider: ConfiguredAiProvider;
} {
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasOpenAi = Boolean(process.env.OPENAI_API_KEY?.trim());

  if (preferred === "gemini" && hasGemini) {
    return { configured: true, provider: "gemini" };
  }
  if (preferred === "openai" && hasOpenAi) {
    return { configured: true, provider: "openai" };
  }
  if (hasGemini) return { configured: true, provider: "gemini" };
  if (hasOpenAi) return { configured: true, provider: "openai" };

  return { configured: false, provider: null };
}

export async function generateAiCompletion({
  systemInstruction,
  prompt,
  tone,
}: {
  systemInstruction: string;
  prompt: string;
  tone: string;
}): Promise<{ text: string; tokensUsed: number; provider: "gemini" | "openai" }> {
  const { configured, provider } = getAiProviderStatus();
  if (!configured || !provider) {
    throw new Error("AI_PROVIDER_NOT_CONFIGURED");
  }

  const fullSystem = `${systemInstruction} Tone requested: ${tone}. Keep formatting clean and readable.`;

  if (provider === "gemini") {
    const apiKey = process.env.GEMINI_API_KEY!.trim();
    const configuredModel = process.env.GEMINI_MODEL?.trim();
    const candidateModels = Array.from(
      new Set([
        ...(configuredModel ? [configuredModel] : []),
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite",
        "gemini-2.0-flash",
        "gemini-1.5-flash",
      ])
    );

    let lastStatus = 500;
    for (const model of candidateModels) {
      let res: Response;
      try {
        res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
            signal: AbortSignal.timeout(15_000),
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: fullSystem }] },
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.7, maxOutputTokens: 2500 },
            }),
          }
        );
      } catch {
        continue;
      }

      lastStatus = res.status;
      if (!res.ok) {
        // Retry fallback models on transient load spikes or retired model IDs
        if (res.status === 404 || res.status === 429 || res.status >= 500) {
          continue;
        }
        throw new Error(`AI provider returned HTTP ${res.status}.`);
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string; thought?: boolean }> };
        }>;
        usageMetadata?: { totalTokenCount?: number };
      };

      const text =
        data.candidates?.[0]?.content?.parts
          ?.filter((p) => !p.thought)
          .map((p) => p.text ?? "")
          .join("")
          .trim() ?? "";

      if (!text) {
        continue;
      }

      return {
        text,
        tokensUsed: data.usageMetadata?.totalTokenCount ?? 0,
        provider: "gemini",
      };
    }

    throw new Error(`AI provider returned HTTP ${lastStatus}.`);
  }

  const apiKey = process.env.OPENAI_API_KEY!.trim();
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(25_000),
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 1400,
      messages: [
        { role: "system", content: fullSystem },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`AI provider returned HTTP ${res.status}.`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    usage?: { total_tokens?: number };
  };

  const text = data.choices?.[0]?.message?.content?.trim() ?? "";
  if (!text) {
    throw new Error("AI provider returned an empty response.");
  }

  return {
    text,
    tokensUsed: data.usage?.total_tokens ?? 0,
    provider: "openai",
  };
}

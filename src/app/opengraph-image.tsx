import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0A1020 0%, #111A2E 52%, #0E1F3A 100%)",
          color: "#F2F5FC",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7565DB, #22C5E8)",
              fontSize: "30px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "0.18em",
              }}
            >
              NEXORA
            </span>
            <span style={{ fontSize: "14px", color: "#22C5E8" }}>
              BEYOND IDEAS. BEYOND LIMITS.
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              maxWidth: "920px",
            }}
          >
            Ideas deserve a bigger universe.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#A4AEC3",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            15+ Digital Tools · 9 AI Studio Workflows · Personal Workspace · Knowledge Hub
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#A4AEC3",
          }}
        >
          <span>Glassmorphic Ecosystem · Dark & Light Modes</span>
          <span style={{ color: "#22C5E8" }}>Next.js · TypeScript · Supabase</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

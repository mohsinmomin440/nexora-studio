import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #111A2E 0%, #0A1020 100%)",
        }}
      >
        <div
          style={{
            width: "112px",
            height: "112px",
            borderRadius: "26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #7565DB 0%, #3B82F6 50%, #22C5E8 100%)",
            color: "#FFFFFF",
            fontSize: "72px",
            fontWeight: 800,
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          N
        </div>
      </div>
    ),
    { ...size }
  );
}

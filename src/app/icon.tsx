import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "44px",
          background:
            "linear-gradient(135deg, #111A2E 0%, #0A1020 100%)",
          border: "4px solid rgba(117, 101, 219, 0.45)",
        }}
      >
        <div
          style={{
            width: "116px",
            height: "116px",
            borderRadius: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #7565DB 0%, #3B82F6 50%, #22C5E8 100%)",
            color: "#FFFFFF",
            fontSize: "76px",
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

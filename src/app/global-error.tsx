"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  console.error("Global root error:", error);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A1020",
          color: "#F2F5FC",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "460px",
            width: "100%",
            padding: "32px",
            borderRadius: "20px",
            background: "rgba(17, 26, 46, 0.88)",
            border: "1px solid rgba(242, 245, 252, 0.12)",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "22px", margin: "0 0 12px" }}>
            NEXORA encountered a critical error
          </h1>
          <p style={{ fontSize: "14px", color: "#A4AEC3", margin: "0 0 24px" }}>
            Please retry to reload the application shell.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #7565DB, #22C5E8)",
              color: "#FFFFFF",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}

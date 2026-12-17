import { ImageResponse } from "next/og";

export const alt = "EmekaBuilds — AI Automation & Software Studio";
export const size = { width: 1200, height: 630 };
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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 0% 100%, rgba(56,189,248,0.22) 0%, transparent 45%), radial-gradient(circle at 100% 0%, rgba(249,115,22,0.20) 0%, transparent 45%), #FFFFFF",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#121212",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: "40px",
              height: "40px",
              gap: "4px",
            }}
          >
            <div style={{ width: "18px", height: "18px", borderRadius: "5px", background: "#202020" }} />
            <div style={{ width: "18px", height: "18px", borderRadius: "5px", background: "#0EA5E9" }} />
            <div style={{ width: "18px", height: "18px", borderRadius: "5px", background: "#F97316" }} />
            <div style={{ width: "18px", height: "18px", borderRadius: "5px", background: "#202020" }} />
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#121212",
            }}
          >
            EMEKABUILDS
          </span>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span
            style={{
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#0284C7",
            }}
          >
            AI Automation &amp; Software Studio
          </span>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#000000",
            }}
          >
            Intelligent Automation.
          </div>
          <div
            style={{
              fontSize: "48px",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#3F3F46",
            }}
          >
            Powerful Software. Real Impact.
          </div>
        </div>

        {/* Bottom Division Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(0,0,0,0.08)",
            paddingTop: "26px",
            fontSize: "20px",
            color: "#6F6F6F",
          }}
        >
          <span>AI Automation · Software Engineering · AI Products</span>
          <span style={{ fontWeight: 600, color: "#121212" }}>
            emekabuilds-web.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}

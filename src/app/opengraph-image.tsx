import { ImageResponse } from "next/og";

// The preview card shown when the site is shared on LinkedIn, WhatsApp, X…
export const alt = "Aditya Kumar — Full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0a0a0f 0%, #16142b 60%, #2a1f5c 100%)",
          color: "#e4e4e7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>
          <span style={{ color: "#818cf8", fontWeight: 700 }}>Aditya</span>
          <span>.dev</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#ffffff" }}>
            Aditya Kumar
          </div>
          <div style={{ marginTop: 18, fontSize: 40, color: "#a5b4fc", fontWeight: 600 }}>
            Full-stack engineer
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#d4d4d8", lineHeight: 1.4, maxWidth: 940 }}>
            Sole engineer behind FluxusForge's multi-tenant HR SaaS — in production at multiple companies.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Node.js", "Fastify", "MongoDB", "Redis", "React", "TypeScript"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 12,
                fontSize: 24,
                color: "#e0e7ff",
                background: "rgba(129,140,248,0.16)",
                border: "1px solid rgba(129,140,248,0.35)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}

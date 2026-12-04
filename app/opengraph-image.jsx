import { ImageResponse } from "next/og";

export const alt = "Salman Ramzan — full-stack engineer and SaaS builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #07111f 0%, #101e38 68%, #142a52 100%)",
        color: "#f8fafc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 26, fontWeight: 700 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 60, height: 60, borderRadius: 16, background: "#4da3ff", color: "#07111f", fontSize: 25 }}>SR</div>
        Portfolio
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
        <div style={{ display: "flex", fontSize: 86, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>
          Salman Ramzan
        </div>
        <div style={{ display: "flex", fontSize: 35, lineHeight: 1.25, color: "#b8c9df" }}>
          Full-stack engineer building developer tools, headless CMS products, and SaaS platforms.
        </div>
      </div>
      <div style={{ display: "flex", gap: 20, alignItems: "center", color: "#7eb9ff", fontSize: 24 }}>
        Koder <span style={{ color: "#6e839e" }}>·</span> Nexis <span style={{ color: "#6e839e" }}>·</span> Nexoas
      </div>
    </div>,
    size
  );
}

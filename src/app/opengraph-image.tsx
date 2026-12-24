import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Reva Gratias: the corporate and commercial estate boutique";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#05110d", color: "#e9f5ee" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#c9f25b", color: "#07150f", fontSize: 34, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>RG</div>
          <div style={{ fontSize: 34, letterSpacing: -0.5 }}>Reva Gratias</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, maxWidth: 940 }}>Advice for the estate, the capital and the people behind it.</div>
          <div style={{ fontSize: 28, color: "#c9f25b" }}>Corporate &amp; commercial estate boutique</div>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const alt = "Rackvisor announces $550K in funding from TipHub";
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
        padding: "64px 72px",
        color: "#F4EFE3",
        background: "#0B0D0B",
        fontFamily: "monospace",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 27, fontWeight: 700 }}>Rackvisor</span>
        <span style={{ fontSize: 18, color: "#CFE8D8", textTransform: "uppercase" }}>
          Funding announcement
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
        <span style={{ fontSize: 112, lineHeight: 1, color: "#E6D7FF" }}>$550K</span>
        <span style={{ marginTop: 22, fontSize: 48, lineHeight: 1.13 }}>
          in funding from TipHub
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(244,239,227,.22)",
          paddingTop: 26,
          fontSize: 20,
          color: "#B9C7A5",
        }}
      >
        <span>28 November 2025</span>
        <span>AI infrastructure data center ops</span>
      </div>
    </div>,
    size,
  );
}

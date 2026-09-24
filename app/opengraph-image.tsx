import { ImageResponse } from "next/og"

export const alt = "João Moitinho | Design Engineer & Creative Full-stack Developer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const line = { fontSize: 120, fontWeight: 700, lineHeight: 0.86, letterSpacing: "-0.05em" } as const
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#f2efe9",
          color: "#0e0d0b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: "#57534b", borderBottom: "1px solid #d6d0c4", paddingBottom: 16 }}>
          <span>João Moitinho</span>
          <span>Design Engineer / Creative Full-stack Developer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", textTransform: "uppercase" }}>
          <div style={{ ...line, display: "flex" }}>I design</div>
          <div style={{ ...line, display: "flex", paddingLeft: 180 }}>
            <span style={{ color: "#0130b4" }}>&amp;</span>&nbsp;ship
          </div>
          <div style={{ ...line, display: "flex" }}>digital products.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: "#57534b" }}>
          <span>Product · Interfaces · AI · Interactive</span>
          <span>moitinho.dev</span>
        </div>
      </div>
    ),
    { ...size },
  )
}

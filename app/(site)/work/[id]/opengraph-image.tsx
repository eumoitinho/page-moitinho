import { ImageResponse } from "next/og"
import { getPortfolioData } from "@/lib/portfolio-data"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return getPortfolioData().projects.map((p) => ({ id: p.id }))
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getPortfolioData().projects.find((p) => p.id === id)

  const title = project?.title.en.split(" | ")[0] ?? "Project"
  const type = project?.type ?? ""
  const skills = project?.skills.slice(0, 5).join(" · ") ?? ""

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
          <span>Case study</span>
          <span>{type}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: title.length > 18 ? 88 : 120, fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.045em", maxWidth: 1040 }}>
            {title}
          </div>
          {skills && <div style={{ display: "flex", fontSize: 24, color: "#57534b" }}>{skills}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: "#57534b" }}>
          <span>
            João Moitinho · <span style={{ color: "#0130b4", marginLeft: 8 }}>Full-stack Software Engineer</span>
          </span>
          <span>moitinho.dev</span>
        </div>
      </div>
    ),
    { ...size },
  )
}

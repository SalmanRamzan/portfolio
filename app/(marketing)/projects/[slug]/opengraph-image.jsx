import { ImageResponse } from "next/og";
import { getProject, projects } from "../../../../data/projects";

export const alt = "Project by Salman Ramzan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function OpenGraphImage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return new Response("Project not found", { status: 404 });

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
        Salman Ramzan / Projects
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 25, maxWidth: 1020 }}>
        <div style={{ display: "flex", color: project.accent, fontSize: 26, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3 }}>
          {project.category} · {project.year}
        </div>
        <div style={{ display: "flex", fontSize: project.name.length > 15 ? 70 : 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.03 }}>
          {project.name}
        </div>
        <div style={{ display: "flex", fontSize: 29, lineHeight: 1.35, color: "#b8c9df" }}>
          {project.tagline}
        </div>
      </div>
      <div style={{ display: "flex", width: 130, height: 7, borderRadius: 6, background: project.accent }} />
    </div>,
    size
  );
}

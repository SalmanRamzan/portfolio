import Hero from "../../../components/sections/Hero";
import PageContainer from "../../../components/layout/PageContainer";
import ProjectsExplorer from "../../../components/projects/ProjectsExplorer";
import { projects } from "../../../data/projects";

export const metadata = {
  title: "Projects",
  description:
    "A selection of end-to-end products I've designed, built, and shipped.",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        variant="about"
        tagline="Projects"
        role="Selected work"
        ctaPrimary={{ label: "Get in touch", href: "/contact" }}
        ctaSecondary={{ label: "About me", href: "/about" }}
      />

      <section className="py-16 sm:py-20">
        <PageContainer>
          <ProjectsExplorer projects={projects} />
        </PageContainer>
      </section>
    </>
  );
}

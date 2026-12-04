import PageContainer from "../../../components/layout/PageContainer";
import ProjectsExplorer from "../../../components/projects/ProjectsExplorer";
import { projects } from "../../../data/projects";

export const metadata = {
  title: "Projects",
  description:
    "Explore the products and experiments built by Engineer Salman Ramzan.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="border-b border-border bg-gradient-soft py-16 sm:py-24">
        <PageContainer>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A closer look at the developer tools, commerce platforms, and web apps I build.
          </p>
        </PageContainer>
      </header>

      <section className="py-10 sm:py-14">
        <PageContainer>
          <ProjectsExplorer projects={projects} />
        </PageContainer>
      </section>
    </>
  );
}

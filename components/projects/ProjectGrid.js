import ProjectCard from "./ProjectCard";

/**
 * Responsive grid of ProjectCards. Reused on Home and Projects page.
 * Black-box: receives an array of projects.
 */
export default function ProjectGrid({ projects }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

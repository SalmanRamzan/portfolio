"use client";

import { useMemo, useState } from "react";
import ProjectGrid from "./ProjectGrid";
import ProjectFilterTabs from "./ProjectFilterTabs";
import { projectCategories } from "../../data/projects";

export default function ProjectsExplorer({ projects }) {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active);
  }, [active, projects]);

  return (
    <div className="flex flex-col gap-8">
      <ProjectFilterTabs
        categories={projectCategories}
        active={active}
        onChange={setActive}
      />
      <ProjectGrid projects={filtered} />
    </div>
  );
}

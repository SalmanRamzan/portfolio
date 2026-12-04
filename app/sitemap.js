import { projects } from "../data/projects";
import { site } from "../data/site";

export default function sitemap() {
  const pages = ["", "/projects", "/about", "/contact"];
  return [
    ...pages.map((path) => ({ url: new URL(path || "/", site.url).toString() })),
    ...projects.map((project) => ({ url: new URL(`/projects/${project.slug}`, site.url).toString() })),
  ];
}

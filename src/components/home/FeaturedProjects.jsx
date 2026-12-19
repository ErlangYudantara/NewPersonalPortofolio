import ProjectCard from "./ProjectCard.jsx";
import { featuredProjects } from "../../data/projects.js";

export default function FeaturedProjects() {
  const [main, ...others] = featuredProjects;

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-accent">SELECTED WORK</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Featured Projects</h2>
        </div>
        <a
          href="#projects"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-fg transition-colors hover:bg-surface-hover"
        >
          View all projects
        </a>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <ProjectCard project={main} layout="featured" />
        <div className="grid gap-4">
          {others.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
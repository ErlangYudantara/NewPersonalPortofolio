import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard.jsx";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { featuredProjects } from "../../data/projects.js";

export default function FeaturedProjects() {
  const [main, ...others] = featuredProjects;
  if (!main) return null;

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-accent">SELECTED WORK</p>
          <AnimatedHeading className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Featured Projects
          </AnimatedHeading>
        </div>
        <Link
          to="/projects"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-fg transition-colors hover:bg-surface-hover"
        >
          View all projects
        </Link>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <ProjectCard project={main} layout="featured" />
        <div className="grid gap-4">
          {others.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={(i + 1) * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
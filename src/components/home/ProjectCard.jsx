import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import TechBadge from "../ui/TechBadge.jsx";
import ProjectThumb from "./ProjectThumb.jsx";
import { fadeUp, hoverLift } from "../animation/variants.js";

function TechList({ tech }) {
  if (!tech?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t}>
          <TechBadge name={t} />
        </li>
      ))}
    </ul>
  );
}

function ViewLink({ url, title }) {
  if (!url) {
    return <span className="text-sm font-medium text-faint">Coming soon</span>;
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-accent"
    >
      View Project
      <ArrowRight
        size={15}
        aria-hidden="true"
        className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
      />
      <span className="sr-only"> {title} (opens in a new tab)</span>
    </a>
  );
}

// layout="featured" = kartu dengan gambar di atas, layout="row" = kartu horizontal
export default function ProjectCard({
  project,
  layout = "row",
  delay = 0,
  imageClass = "h-56 md:h-60",
  className = "",
}) {
  const { title, description, tech, url } = project;

  if (layout === "featured") {
    return (
      <motion.article
        {...fadeUp(delay)}
        {...hoverLift}
        className={`flex h-full flex-col rounded-[32px] border border-line bg-card/95 p-4 ${className}`}
      >
        <div className={imageClass}>
          <ProjectThumb project={project} className="size-full" />
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 text-muted">{description}</p>
          <TechList tech={tech} />
          <div className="mt-auto pt-5">
            <ViewLink url={url} title={title} />
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      {...fadeUp(delay)}
      {...hoverLift}
      className={`flex flex-col gap-5 rounded-[32px] border border-line bg-card/70 p-4 backdrop-blur-sm sm:flex-row sm:items-center ${className}`}
    >
      <div className="h-44 shrink-0 sm:h-48 sm:w-50">
        <ProjectThumb project={project} className="size-full" />
      </div>
      <div className="pr-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <TechList tech={tech} />
        <div className="mt-4">
          <ViewLink url={url} title={title} />
        </div>
      </div>
    </motion.article>
  );
}
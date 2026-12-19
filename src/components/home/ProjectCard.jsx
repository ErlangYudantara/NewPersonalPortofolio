import { ArrowRight } from "lucide-react";
import TechBadge from "../ui/TechBadge.jsx";

// layout="featured" = kartu besar (gambar di atas), layout="row" = kartu horizontal
export default function ProjectCard({ project, layout = "row" }) {
  const { title, description, tech, gradient, url, image } = project;

  const thumb = image ? (
    <img src={image} alt={title} className="size-full rounded-3xl object-cover" />
  ) : (
    <div className={`size-full rounded-3xl bg-gradient-to-br ${gradient}`} />
  );

  if (layout === "featured") {
    return (
      <article className="flex h-full flex-col rounded-[32px] border border-line bg-card/95 p-4">
        <div className="h-56 md:h-60">{thumb}</div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 text-muted">{description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => <li key={t}><TechBadge name={t} /></li>)}
          </ul>
          <a
            href={url}
            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-medium hover:text-accent"
          >
            View Project <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-5 rounded-[32px] border border-line bg-card/70 p-4 backdrop-blur-sm sm:flex-row sm:items-center">
      <div className="h-44 shrink-0 sm:h-48 sm:w-50">{thumb}</div>
      <div className="pr-2">
        <h3 className="text-xl font-semibold">
          <a href={url} className="hover:text-accent">{title}</a>
        </h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => <li key={t}><TechBadge name={t} /></li>)}
        </ul>
      </div>
    </article>
  );
}
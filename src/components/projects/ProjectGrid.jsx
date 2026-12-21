import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import ProjectCard from "../home/ProjectCard.jsx";
import Pagination from "../ui/Pagination.jsx";
import { projects } from "../../data/projects.js";

const PER_PAGE = 6; // tata letak dirancang untuk maksimal 6 kartu per halaman

// Lebar tiap kartu (dari 4 kolom): baris 1 = 2+1+1, baris 2 menyesuaikan sisa kartu
function getSpans(n) {
  if (n <= 0) return [];
  if (n === 1) return [4];
  if (n === 2) return [2, 2];
  const rest = { 0: [], 1: [4], 2: [2, 2], 3: [1, 1, 2] }[n - 3] ?? [];
  return [2, 1, 1, ...rest];
}

const SPAN_CLASS = {
  1: "",
  2: "sm:col-span-2",
  4: "sm:col-span-2 lg:col-span-4",
};

export default function ProjectGrid() {
  const [params, setParams] = useSearchParams();
  const gridRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(projects.length / PER_PAGE));
  const requested = Number.parseInt(params.get("page") ?? "1", 10) || 1;
  const page = Math.min(Math.max(1, requested), totalPages);

  const items = projects.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const spans = getSpans(items.length);

  const goTo = (p) => {
    setParams(p === 1 ? {} : { page: String(p) });
    gridRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <section ref={gridRef} aria-label="Projects" className="scroll-mt-28">
      {/* key={page}: animasi masuk diputar ulang tiap pindah halaman */}
      <div key={page} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            layout="featured"
            imageClass="h-64 md:h-72"
            delay={i * 0.06}
            className={SPAN_CLASS[spans[i] ?? 1]}
          />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={goTo} />
    </section>
  );
}
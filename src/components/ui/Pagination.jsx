import { ChevronLeft, ChevronRight } from "lucide-react";

const base =
  "inline-flex size-11 items-center justify-center rounded-full border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-40";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-col items-center gap-3">
      <ul className="flex items-center gap-2">
        <li>
          <button
            type="button"
            onClick={() => onChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
            className={`${base} border-line bg-surface hover:bg-surface-hover`}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        </li>

        {pages.map((p) => (
          <li key={p}>
            <button
              type="button"
              onClick={() => onChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? "page" : undefined}
              className={`${base} ${
                p === page
                  ? "border-transparent bg-inverse text-inverse-fg"
                  : "border-line bg-surface text-fg hover:bg-surface-hover"
              }`}
            >
              {p}
            </button>
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={() => onChange(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
            className={`${base} border-line bg-surface hover:bg-surface-hover`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </li>
      </ul>

      <p aria-live="polite" className="text-xs text-muted">
        Page {page} of {totalPages}
      </p>
    </nav>
  );
}
import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import CertificateCard from "./CertificateCard.jsx";
import Pagination from "../ui/Pagination.jsx";
import { certificates } from "../../data/certificates.js";

const PER_PAGE = 6; // tata letak dirancang untuk maksimal 6 kartu per halaman

// Lebar tiap kartu (dari 4 kolom): 6 kartu = 2,1,1 lalu 1,1,2 seperti di desain
const LAYOUTS = {
  1: [4],
  2: [2, 2],
  3: [2, 1, 1],
  4: [2, 1, 1, 4],
  5: [2, 1, 1, 2, 2],
  6: [2, 1, 1, 1, 1, 2],
};

const SPAN_CLASS = {
  1: "",
  2: "sm:col-span-2",
  4: "sm:col-span-2 lg:col-span-4",
};

export default function CertificateGrid() {
  const [params, setParams] = useSearchParams();
  const gridRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(certificates.length / PER_PAGE));
  const requested = Number.parseInt(params.get("page") ?? "1", 10) || 1;
  const page = Math.min(Math.max(1, requested), totalPages);

  const items = certificates.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const spans = LAYOUTS[items.length] ?? [];

  const goTo = (p) => {
    setParams(p === 1 ? {} : { page: String(p) });
    gridRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <section ref={gridRef} aria-label="Certificates" className="scroll-mt-28">
      {/* key={page}: animasi masuk diputar ulang tiap pindah halaman */}
      <div key={page} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((cert, i) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            wide={(spans[i] ?? 1) >= 2}
            delay={i * 0.06}
            className={SPAN_CLASS[spans[i] ?? 1]}
          />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={goTo} />
    </section>
  );
}
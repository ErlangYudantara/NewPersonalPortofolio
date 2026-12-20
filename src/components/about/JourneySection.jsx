import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import SectionHeading from "../ui/SectionHeading.jsx";
import JourneyCard from "./JourneyCard.jsx";
import { journey } from "../../data/journey.js";
import { fadeUp } from "../animation/variants.js";

const arrowClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Digandakan agar loop tetap jalan saat 3 card tampil sekaligus; salinan hanya dekoratif
const slides = [
  ...journey.map((item) => ({ item, key: item.id, copy: false })),
  ...journey.map((item) => ({ item, key: `${item.id}-copy`, copy: true })),
];

export default function JourneySection() {
  const [openCount, setOpenCount] = useState(0); // jumlah card yang sedang dibalik

  const plugins = useMemo(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduce
      ? []
      : [Autoplay({ delay: 3800, stopOnInteraction: false, stopOnMouseEnter: true })];
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, plugins);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Berhenti menggeser otomatis selama ada card yang sedang dibaca
  useEffect(() => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;
    if (openCount > 0) autoplay.stop();
    else autoplay.play();
  }, [emblaApi, openCount]);

  const handleFlip = useCallback((isOpen) => {
    setOpenCount((c) => Math.max(0, c + (isOpen ? 1 : -1)));
  }, []);

  return (
    <section>
      <SectionHeading eyebrow="MY JOURNEY" title="Experience & Education">
        <div className="flex gap-2">
          <button type="button" onClick={prev} aria-label="Previous" className={arrowClass}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={next} aria-label="Next" className={arrowClass}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </SectionHeading>

      <motion.div {...fadeUp()} className="mt-8">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="-ml-4 flex cursor-grab touch-pan-y active:cursor-grabbing">
            {slides.map(({ item, key, copy }) => (
              <div
                key={key}
                aria-hidden={copy ? "true" : undefined}
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <JourneyCard item={item} onFlipChange={handleFlip} decorative={copy} />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
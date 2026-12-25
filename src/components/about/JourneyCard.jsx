import { useId, useState } from "react";
import { motion } from "motion/react";
import { RotateCw, ArrowLeft } from "lucide-react";
import OrgLogo from "./OrgLogo.jsx";

export default function JourneyCard({ item, onFlipChange, decorative = false }) {
  const { period, title, org, logo, description, activitiesHeading, activities } = item;
  const [flipped, setFlipped] = useState(false);
  const backId = useId();

  const setFlip = (value) => {
    setFlipped(value);
    onFlipChange?.(value);
  };

  const face =
    "absolute inset-0 flex flex-col rounded-[32px] border border-line bg-card p-7 [backface-visibility:hidden]";

  return (
    <div className="relative h-[500px] [perspective:1200px]">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative size-full [transform-style:preserve-3d]"
      >
        {/* Sisi depan */}
        <button
          type="button"
          onClick={() => setFlip(true)}
          aria-expanded={flipped}
          aria-controls={backId}
          aria-hidden={flipped}
          tabIndex={flipped || decorative ? -1 : 0}
          className={`${face} select-none text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            flipped ? "pointer-events-none" : ""
          }`}
        >
          <span className="flex items-start justify-between gap-3">
            <span className="block pt-1 text-sm font-medium text-accent">{period}</span>
            <OrgLogo logo={logo} />
          </span>
          <span className="mt-3 block text-2xl font-semibold leading-snug">{title}</span>
          <span className="mt-3 block text-sm font-medium">{org}</span>
          <span className="mt-2 line-clamp-6 text-sm leading-relaxed text-muted">
            {description}
          </span>
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-accent">
            <RotateCw size={15} aria-hidden="true" />
            See activities
          </span>
        </button>

        {/* Sisi belakang */}
        <div
          id={backId}
          aria-hidden={!flipped}
          className={`${face} [transform:rotateY(180deg)] ${flipped ? "" : "pointer-events-none"}`}
        >
          <p className="text-sm font-medium text-accent">{org}</p>
          <h4 className="mt-2 text-xl font-semibold leading-snug">{activitiesHeading}</h4>

          <ul
            data-lenis-prevent
            className="mt-4 min-h-0 flex-1 space-y-4 overflow-y-auto pr-1"
          >
            {activities.map((a) => (
              <li key={a.title} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <p>
                  <span className="font-medium">{a.title}: </span>
                  <span className="text-muted">{a.text}</span>
                </p>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setFlip(false)}
            tabIndex={flipped && !decorative ? 0 : -1}
            className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}
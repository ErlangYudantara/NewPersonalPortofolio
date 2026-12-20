import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import useGithubContributions from "../../hooks/useGithubContributions.js";
import { fadeUp } from "../animation/variants.js";
import { profile } from "../../data/profile.js";

const LEVELS = [
  "bg-surface",
  "bg-emerald-900 light:bg-emerald-200",
  "bg-emerald-700 light:bg-emerald-300",
  "bg-emerald-500",
  "bg-emerald-400 light:bg-emerald-700",
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STEP = 15; // lebar kolom 12px + gap 3px

const monthOf = (week) => {
  const first = week?.find(Boolean);
  return first ? new Date(first.date + "T00:00:00").getMonth() : -1;
};

export default function GitHubContributions() {
  const { status, weeks, total } = useGithubContributions(profile.github);
  const scrollRef = useRef(null);

  // Tampilkan bulan terbaru dulu (penting di HP)
  useEffect(() => {
    if (status === "ready" && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [status]);

  const labels = weeks.map((w, i) =>
    i === 0 || monthOf(w) !== monthOf(weeks[i - 1]) ? MONTHS[monthOf(w)] : null
  );
  if (labels[0] && (labels[1] || labels[2])) labels[0] = null; // hindari label menumpuk

  return (
    <motion.section {...fadeUp()} className="mt-4 rounded-[32px] border border-line bg-card/95 p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-medium">
          {status === "ready"
            ? `${total.toLocaleString("en-US")} contributions in the last year`
            : "GitHub contributions"}
        </h3>
        <a
          href={`https://github.com/${profile.github}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent"
        >
          @{profile.github} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {status === "loading" && (
        <div className="mt-5 h-[140px] animate-pulse rounded-2xl bg-surface" aria-label="Loading contributions" />
      )}

      {status === "error" && (
        <p className="mt-5 text-sm text-muted">
          Contributions can't be loaded right now. You can still see them on GitHub.
        </p>
      )}

      {status === "ready" && (
        <>
          <div className="mt-5 flex gap-2">
            <div className="mt-5 grid shrink-0 grid-rows-7 gap-[3px] pr-1 text-[10px] leading-3 text-muted" aria-hidden="true">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => <span key={i} className="h-3">{d}</span>)}
            </div>

            <div
              ref={scrollRef}
              role="img"
              aria-label={`${total} contributions in the last year`}
              className="overflow-x-auto pb-2"
            >
              <div className="relative mb-1 h-4" style={{ width: weeks.length * STEP }}>
                {labels.map((l, i) =>
                  l ? (
                    <span key={i} className="absolute text-[10px] text-muted" style={{ left: i * STEP }}>{l}</span>
                  ) : null
                )}
              </div>
              <div className="flex gap-[3px]">
                {weeks.map((week, wi) => (
                  <div key={wi} className="grid grid-rows-7 gap-[3px]">
                    {week.map((d, di) =>
                      d ? (
                        <span
                          key={di}
                          title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                          className={`size-3 rounded-[3px] ${LEVELS[d.level] ?? LEVELS[0]}`}
                        />
                      ) : (
                        <span key={di} className="size-3" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted" aria-hidden="true">
            Less
            {LEVELS.map((c, i) => <span key={i} className={`size-3 rounded-[3px] ${c}`} />)}
            More
          </div>
        </>
      )}
    </motion.section>
  );
}
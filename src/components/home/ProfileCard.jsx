import { motion } from "motion/react";
import TiltCard from "../animation/TiltCard.jsx";
import { fadeUp } from "../animation/variants.js";

export default function ProfileCard({
  photo,
  title = "Erlang Yudantara",
  subtitle = "Web Developer",
  className = "min-h-[420px]",
}) {
  return (
    <TiltCard className={className}>
      <motion.div
        {...fadeUp(0.15)}
        className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-violet-500 via-sky-400 to-cyan-400"
      >
        {photo ? (
          <>
            <img
              src={photo}
              alt="Erlang Yudantara"
              className="absolute inset-0 size-full origin-top scale-110 object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-8xl font-extrabold tracking-tight">EY</span>
            <span className="mt-2 text-sm">Replace with your photo</span>
          </div>
        )}

        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-black/30 px-4 py-3 text-white backdrop-blur-md">
          <p className="truncate font-semibold">{title}</p>
          <p className="text-xs text-white/80">{subtitle}</p>
        </div>
      </motion.div>
    </TiltCard>
  );
}
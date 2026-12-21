import { motion } from "motion/react";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";

export default function ProjectsHero() {
  return (
    <motion.div
      {...fadeUp()}
      className="rounded-[32px] border border-line bg-card/95 p-8 md:p-12"
    >
      <p className="text-xs font-medium tracking-[0.2em] text-accent">PORTFOLIO</p>
      <AnimatedHeading
        as="h1"
        className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl"
      >
        My Projects
      </AnimatedHeading>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        Web apps and systems I have built, from campus platforms to supply chain tools.
      </p>
    </motion.div>
  );
}
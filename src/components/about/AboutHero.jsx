import { motion } from "motion/react";
import Button from "../ui/Button.jsx";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";
import { profile } from "../../data/profile.js";

export default function AboutHero() {
  return (
    <motion.div
      {...fadeUp()}
      className="flex flex-col justify-center rounded-[32px] border border-line bg-card/95 p-8 md:p-12"
    >
      <p className="text-xs font-medium tracking-[0.2em] text-accent">ABOUT ME</p>
      <AnimatedHeading
        as="h1"
        className="mt-4 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl"
      >
        A developer who cares about the details.
      </AnimatedHeading>

      <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted">
        {profile.bio.map((p) => <p key={p}>{p}</p>)}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/projects">Explore My Projects</Button>
        <Button variant="secondary" to="/contact">Contact Me</Button>
      </div>
    </motion.div>
  );
}
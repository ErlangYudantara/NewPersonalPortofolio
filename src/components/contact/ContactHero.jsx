import { motion } from "motion/react";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";

export default function ContactHero({ onWrite }) {
  return (
    <motion.div
      {...fadeUp()}
      className="rounded-[32px] border border-line bg-card/95 p-8 md:p-12"
    >
      <p className="text-xs font-medium tracking-[0.2em] text-accent">CONTACT</p>
      <AnimatedHeading
        as="h1"
        className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl"
      >
        Let’s Collaborate
      </AnimatedHeading>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Got an idea, a question, or just want to say hi? Leave a message in the conversation
        below, or reach me directly by email or social media.
      </p>
      <motion.button
        type="button"
        onClick={onWrite}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-inverse px-6 py-3 text-sm font-medium text-inverse-fg transition-colors hover:bg-inverse-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Write a message
      </motion.button>
    </motion.div>
  );
}
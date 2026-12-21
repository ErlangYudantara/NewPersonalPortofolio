import { motion } from "motion/react";
import Button from "../ui/Button.jsx";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";

export default function ProjectsCta() {
  return (
    <motion.div
      {...fadeUp()}
      className="flex flex-col gap-6 rounded-[32px] border border-line bg-gradient-to-r from-indigo-900/80 via-indigo-950 to-indigo-950 p-8 md:flex-row md:items-center md:justify-between md:p-11 light:from-indigo-200 light:via-indigo-100 light:to-indigo-50"
    >
      <div>
        <AnimatedHeading className="text-3xl font-bold tracking-tight md:text-4xl">
          Have a project in mind?
        </AnimatedHeading>
        <p className="mt-3 text-muted light:text-indigo-950/80">
          Let's talk about how I can help bring your idea to life.
        </p>
      </div>
      <Button to="/contact" className="w-fit shrink-0">Contact Me</Button>
    </motion.div>
  );
}
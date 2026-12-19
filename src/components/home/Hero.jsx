import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Button from "../ui/Button.jsx";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";

export default function Hero() {
  return (
    <motion.div
      {...fadeUp()}
      className="flex flex-col justify-center rounded-[32px] border border-line bg-card/95 p-8 md:p-12"
    >
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-fg">
        <span className="size-2 rounded-full bg-emerald-400" />
        Available for freelance work
      </span>

      <p className="mt-6 text-lg text-accent">Hi, I'm Erlang Yudantara</p>

      <AnimatedHeading
        as="h1"
        className="mt-3 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl"
      >
        I craft clean, modern digital experiences.
      </AnimatedHeading>

      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
        Web developer who turns ideas into fast, accessible and beautiful products.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="#projects">View Projects</Button>
        <Button variant="secondary" href="https://drive.google.com/file/d/1uqWag7MQOhPjIsZZaFnIzveeSDECvR08/view?usp=drivesdk" icon={ArrowRight}>
          Download CV
        </Button>
      </div>
    </motion.div>
  );
}

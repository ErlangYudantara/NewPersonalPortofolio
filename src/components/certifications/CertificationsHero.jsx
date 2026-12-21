import { motion } from "motion/react";
import AnimatedHeading from "../animation/AnimatedHeading.jsx";
import { fadeUp } from "../animation/variants.js";
import { certificates } from "../../data/certificates.js";

function Stat({ label, value, caption, className = "", delay = 0 }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className={`flex flex-col justify-between rounded-[32px] border border-line p-7 ${className}`}
    >
      <p className="text-xs font-medium tracking-[0.2em] text-muted">{label}</p>
      <div className="mt-8">
        <p className="text-6xl font-bold tracking-tight">{value}</p>
        <p className="mt-2 text-sm text-muted">{caption}</p>
      </div>
    </motion.div>
  );
}

export default function CertificationsHero() {
  const total = certificates.length;
  const organizations = new Set(certificates.map((c) => c.issuer)).size;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <motion.div
        {...fadeUp()}
        className="rounded-[32px] border border-line bg-card/95 p-8 sm:col-span-2 md:p-11"
      >
        <p className="text-xs font-medium tracking-[0.2em] text-accent">CREDENTIALS</p>
        <AnimatedHeading
          as="h1"
          className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl"
        >
          Certifications
        </AnimatedHeading>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          Courses and professional certificates that keep my skills sharp and up to date.
        </p>
      </motion.div>

      <Stat
        label="TOTAL"
        value={total}
        caption="Certificates earned"
        delay={0.08}
        className="bg-card/95"
      />
      <Stat
        label="TOTAL"
        value={organizations}
        caption="Issuing organizations"
        delay={0.16}
        className="bg-gradient-to-b from-teal-900/70 to-teal-950/50 light:from-teal-200 light:to-teal-50"
      />
    </div>
  );
}
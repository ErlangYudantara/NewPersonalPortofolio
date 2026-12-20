import { motion } from "motion/react";

export default function SkillIcon({ name, icon: Icon, color = "currentColor" }) {
  return (
    <motion.li whileHover={{ y: -3 }} className="group relative">
      <span
        className="flex size-12 items-center justify-center rounded-2xl border border-line bg-surface"
        style={{ color }}
      >
        <Icon size={24} aria-hidden="true" />
        <span className="sr-only">{name}</span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-inverse px-2.5 py-1 text-xs font-medium text-inverse-fg opacity-0 transition-opacity group-hover:opacity-100"
      >
        {name}
      </span>
    </motion.li>
  );
}
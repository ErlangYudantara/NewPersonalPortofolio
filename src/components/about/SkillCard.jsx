import { motion } from "motion/react";
import SkillIcon from "./SkillIcon.jsx";
import { fadeUp } from "../animation/variants.js";

export default function SkillCard({ group, className = "", delay = 0 }) {
  const { icon: Icon, gradient, title, description, skills } = group;
  return (
    <motion.article
      {...fadeUp(delay)}
      className={`rounded-[32px] border border-line bg-card/95 p-7 ${className}`}
    >
      <span
        className={`inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white`}
      >
        <Icon size={22} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-3">
        {skills.map((s) => <SkillIcon key={s.name} {...s} />)}
      </ul>
    </motion.article>
  );
}
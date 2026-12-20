import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { socials } from "../../data/socials.js";
import { fadeUp } from "../animation/variants.js";

export default function SocialLinks() {
  return (
    <motion.div
      {...fadeUp(0.15)}
      className="self-start rounded-[32px] border border-line bg-card/95 p-7"
    >
      <h2 className="text-xs font-medium tracking-[0.2em] text-muted">FIND ME ON</h2>
      <ul className="mt-3 divide-y divide-line">
        {socials.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <motion.a
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group flex items-center justify-between py-3.5 text-lg hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <Icon size={18} aria-hidden="true" />
                {label}
              </span>
              <ArrowUpRight size={16} className="text-faint group-hover:text-accent" aria-hidden="true" />
            </motion.a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
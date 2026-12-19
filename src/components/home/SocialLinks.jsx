import { ArrowUpRight } from "lucide-react";
import { socials } from "../../data/socials.js";

export default function SocialLinks() {
  return (
    <div className="rounded-[32px] border border-line bg-card/95 p-7">
      <h2 className="text-xs font-medium tracking-[0.2em] text-muted">FIND ME ON</h2>
      <ul className="mt-4 space-y-1">
        {socials.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between py-2 text-lg hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <Icon size={18} aria-hidden="true" />
                {label}
              </span>
              <ArrowUpRight size={16} className="text-faint group-hover:text-accent" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
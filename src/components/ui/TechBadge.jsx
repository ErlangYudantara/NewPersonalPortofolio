import { techIcons, fallbackIcon } from "../../data/techIcons.js";

export default function TechBadge({ name }) {
  const Icon = techIcons[name] ?? fallbackIcon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-fg">
      <Icon size={13} aria-hidden="true" />
      {name}
    </span>
  );
}
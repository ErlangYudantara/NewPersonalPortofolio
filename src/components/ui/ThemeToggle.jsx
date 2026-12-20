import { Sun, Moon } from "lucide-react";
import { motion } from "motion/react";
import useTheme from "../../hooks/useTheme.js";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const handleClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      whileHover={{ rotate: 15 }}
      whileTap={{ scale: 0.88 }}
      className="inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Icon size={20} aria-hidden="true" />
    </motion.button>
  );
}
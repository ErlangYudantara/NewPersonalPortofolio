import { motion } from "motion/react";

const variants = {
  primary: "bg-inverse text-inverse-fg hover:bg-inverse-hover",
  secondary: "border border-line bg-surface text-fg hover:bg-surface-hover",
};

export default function Button({
  variant = "primary",
  href,
  icon: Icon,
  children,
  className = "",
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
      {Icon && (
        <Icon
          size={16}
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1"
        />
      )}
    </motion.a>
  );
}
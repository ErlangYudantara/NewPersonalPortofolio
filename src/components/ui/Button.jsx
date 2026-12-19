const variants = {
  primary: "bg-inverse text-inverse-fg hover:bg-inverse-hover",
  secondary: "border border-line bg-surface text-fg hover:bg-surface-hover",
};

export default function Button({ variant = "primary", href, children, className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}
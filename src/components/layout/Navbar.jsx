import { navLinks } from "../../data/navLinks.js";
import ThemeToggle from "../ui/ThemeToggle.jsx";

export default function Navbar({ active = "Home" }) {
  return (
    <header className="sticky top-4 z-20">
      <nav className="flex items-center justify-between rounded-full border border-line bg-nav px-4 py-3 backdrop-blur md:px-7">
        <a href="#home" className="text-xl font-bold tracking-tight">
          Erlang.
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-current={label === active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  label === active
                    ? "bg-surface-hover text-fg"
                    : "text-faint hover:text-fg"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  );
}
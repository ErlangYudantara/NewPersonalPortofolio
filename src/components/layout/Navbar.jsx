import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks.js";
import ThemeToggle from "../ui/ThemeToggle.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-4 z-20">
      <nav className="flex items-center justify-between rounded-full border border-line bg-nav px-4 py-3 backdrop-blur md:px-7">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Erlang.
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? "bg-surface-hover text-fg" : "text-faint hover:text-fg"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  );
}
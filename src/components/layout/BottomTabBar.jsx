import { navLinks } from "../../data/navLinks.js";

export default function BottomTabBar({ active = "Home" }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 md:hidden"
    >
      <ul className="grid grid-cols-5 rounded-full border border-line bg-nav p-1.5 shadow-lg backdrop-blur-xl">
        {navLinks.map(({ label, short, href, icon: Icon }) => {
          const isActive = label === active;
          return (
            <li key={label}>
              <a
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                  isActive ? "bg-surface-hover text-fg" : "text-faint hover:text-fg"
                }`}
              >
                <Icon size={20} aria-hidden="true" />
                {short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
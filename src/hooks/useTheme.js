import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";

const KEY = "theme";

function getInitial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* localStorage tidak tersedia */
  }
  return "dark";
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* abaikan */
    }
  }, [theme]);

  // origin = titik pusat lingkaran (posisi tombol); tanpa origin, dari tengah layar
  const toggle = useCallback(
    (origin) => {
      const next = theme === "dark" ? "light" : "dark";
      const root = document.documentElement;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!document.startViewTransition || reduceMotion) {
        setTheme(next);
        return;
      }

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.classList.add("theme-switching");

      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
        root.dataset.theme = next;
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
            },
            {
              duration: 750,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => root.classList.remove("theme-switching"));
    },
    [theme]
  );

  return { theme, toggle };
}
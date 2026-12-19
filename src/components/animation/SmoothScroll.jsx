import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Hormati pengaturan "kurangi gerakan" di perangkat
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // link #projects, #contact, dll ikut halus; offset menyesuaikan navbar sticky
      anchors: { offset: -100 },
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return children;
}
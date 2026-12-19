// Animasi masuk saat card terlihat di layar (sekali saja)
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
  viewport: { once: true, margin: "-60px" },
});

// Card terangkat sedikit saat di-hover
export const hoverLift = {
  whileHover: {
    y: -4,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};
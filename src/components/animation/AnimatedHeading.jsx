import { Fragment, useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap.js";

export default function AnimatedHeading({
  as: Tag = "h2",
  children,
  className = "",
  stagger = 0.06,
}) {
  const ref = useRef(null);
  const text = String(children);
  const words = text.split(" ");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-word]", {
        yPercent: 110,
        duration: 0.9,
        ease: "power3.out",
        stagger,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [text, stagger]);

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
          >
            <span data-word className="inline-block will-change-transform">
              {word}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
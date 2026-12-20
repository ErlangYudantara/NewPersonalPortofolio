import AnimatedHeading from "../animation/AnimatedHeading.jsx";

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-medium tracking-[0.2em] text-accent">{eyebrow}</p>
        <AnimatedHeading className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </AnimatedHeading>
      </div>
      {children}
    </div>
  );
}
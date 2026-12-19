export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-page">
      <div className="absolute -left-40 top-[10%] h-[520px] w-[420px] rounded-full bg-blob/50 blur-[140px]" />
      <div className="absolute -right-48 top-[45%] h-[560px] w-[460px] rounded-full bg-blob/45 blur-[150px]" />
      <div className="absolute -left-32 bottom-[-5%] h-[420px] w-[420px] rounded-full bg-blob/40 blur-[140px]" />
    </div>
  );
}
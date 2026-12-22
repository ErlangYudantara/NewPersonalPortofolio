import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

// Ganti / tambah tech stack di sini. Posisinya diatur otomatis
const TECHS = [
  { name: "JavaScript", file: "javascript/javascript-original.svg" },
  { name: "TypeScript", file: "typescript/typescript-original.svg" },
  { name: "HTML", file: "html5/html5-original.svg" },
  { name: "CSS", file: "css3/css3-original.svg" },
  { name: "React", file: "react/react-original.svg" },
  { name: "Tailwind", file: "tailwindcss/tailwindcss-original.svg" },
  { name: "Python", file: "python/python-original.svg" },
  { name: "Laravel", file: "laravel/laravel-original.svg" },
  { name: "Supabase", file: "supabase/supabase-original.svg" },
  { name: "MySQL", file: "mysql/mysql-original.svg" },
  { name: "PostgreSQL", file: "postgresql/postgresql-original.svg" },
];

// Separuh ikon di area atas, separuh di bawah. Area tengah khusus untuk teks
const TOP_COUNT = Math.ceil(TECHS.length / 2);
const STACK = TECHS.map((tech, i) => {
  const isTop = i < TOP_COUNT;
  const index = isTop ? i : i - TOP_COUNT;
  const count = isTop ? TOP_COUNT : TECHS.length - TOP_COUNT;
  return { ...tech, isTop, x: 8 + ((index + 0.5) / count) * 84, y: isTop ? 17 : 82 };
});

const WAKE_DURATION = 3500; // lama adegan "Wake Up" (ms)
const WELCOME_DURATION = 3200; // lama adegan "Welcome" (ms)
const STORAGE_KEY = "introSeen";

// Intro hanya tampil sekali per sesi (tab browser)
function hasSeenIntro() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

// Titik awal acak untuk tiap ikon
function randomOffsets() {
  return STACK.map((tech) => {
    return {
      // Masuk dari luar: ikon atas dari atas, ikon bawah dari bawah
      x: (Math.random() - 0.5) * 600,
      y: (tech.isTop ? -1 : 1) * (200 + Math.random() * 250),
      delay: 0.6 + Math.random() * 1.2,
      // Titik-titik acak yang dilewati ikon saat lari-larian (persen layar)
      path: Array.from({ length: 4 }, () => ({
        x: 8 + Math.random() * 84,
        // Tetap di jalurnya sendiri supaya tidak melewati teks
        y: (tech.isTop ? 8 : 73) + Math.random() * 18,
      })),
    };
  });
}

const titleClass =
  "text-center text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl";

export default function IntroScreen({ children }) {
  const [phase, setPhase] = useState(() => (hasSeenIntro() ? "done" : "wake"));
  const [offsets] = useState(randomOffsets);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (phase === "done") {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // penyimpanan diblokir: intro akan tampil lagi, tidak masalah
      }
      return;
    }
    const timer = setTimeout(
      () => setPhase(phase === "wake" ? "welcome" : "done"),
      phase === "wake" ? WAKE_DURATION : WELCOME_DURATION,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <>
      {/* Website baru dirender setelah intro, supaya animasinya tidak terlewat */}
      {phase === "done" && children}

      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] overflow-hidden bg-[#0a0a0a]"
          >
            <AnimatePresence mode="wait">
              {phase === "wake" ? (
                <motion.div
                  key="wake"
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className={`relative z-10 drop-shadow-[0_0_16px_#000] ${titleClass}`}
                  >
                    Wake Up
                    <br />
                    Daddy’s Home
                  </motion.h1>

                  {STACK.map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      initial={{ left: `${tech.x}%`, top: `${tech.y}%` }}
                      animate={
                        reducedMotion
                          ? undefined
                          : {
                              left: [tech.x, ...offsets[i].path.map((p) => p.x), tech.x].map((v) => `${v}%`),
                              top: [tech.y, ...offsets[i].path.map((p) => p.y), tech.y].map((v) => `${v}%`),
                            }
                      }
                      transition={{
                        duration: 6,
                        delay: offsets[i].delay + 0.5,
                        ease: "easeInOut",
                        repeat: Infinity,
                      }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.3, x: offsets[i].x, y: offsets[i].y }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 90,
                          damping: 14,
                          delay: offsets[i].delay,
                        }}
                        className="flex flex-col items-center gap-2"
                      >
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-white md:size-16">
                          <img src={`${ICON_BASE}/${tech.file}`} alt="" className="size-7 md:size-10" />
                        </div>
                        <span className="text-xs text-white/70">{tech.name}</span>
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {/* Gelombang cahaya di belakang teks */}
                  {[0, 1, 2].map((ring) => (
                    <motion.span
                      key={ring}
                      aria-hidden="true"
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1.6, opacity: [0, 0.7, 0] }}
                      transition={{ duration: 2.4, delay: ring * 0.6, repeat: Infinity, ease: "easeOut" }}
                      className="absolute size-72 rounded-full border border-white shadow-[0_0_40px_rgba(255,255,255,0.5)] md:size-[28rem]"
                    />
                  ))}

                  <div className="relative flex flex-col items-center">

                    <h1 className={titleClass}>
                      Welcome
                      <br />
                      Home Sir
                    </h1>
                    {/* Bar loading, penuh saat masuk ke website */}
                    <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: WELCOME_DURATION / 1000 - 0.4, delay: 0.4, ease: "easeInOut" }}
                        className="h-full origin-left bg-white"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { spotifyUrl } from "../../data/spotify.js";
import { useMusic } from "../../context/MusicContext.js";
import { fadeUp } from "../animation/variants.js";

const HEIGHT = 152;

export default function MusicPlayer() {
  const { status, autoplay, setAutoplay, registerSlot } = useMusic();

  return (
    <motion.section
      {...fadeUp(0.1)}
      aria-label="Music"
      className="rounded-[32px] border border-line bg-card/95 p-5 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-xs font-medium tracking-[0.2em] text-muted">ON REPEAT</h2>

        <div className="flex items-center gap-4 text-xs text-muted">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={autoplay}
              onChange={(e) => setAutoplay(e.target.checked)}
              className="size-3.5 accent-accent"
            />
            Start on first tap
          </label>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-accent"
          >
            Open on Spotify <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Tempat kosong: player Spotify melayang tepat di atas area ini */}
      <div
        ref={registerSlot}
        className="relative mt-4 rounded-2xl"
        style={{ height: HEIGHT }}
      >
        {status === "loading" && (
          <div className="absolute inset-0 animate-pulse rounded-2xl bg-surface" aria-label="Loading player" />
        )}
        {status === "invalid" && (
          <p role="status" className="text-sm text-muted">
            Paste your Spotify link in <code>src/data/spotify.js</code> to show the player here.
          </p>
        )}
      </div>
    </motion.section>
  );
}
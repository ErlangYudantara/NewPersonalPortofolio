import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MusicContext } from "./MusicContext.js";
import { spotifyUrl } from "../data/spotify.js";
import { parseSpotify, loadSpotifyApi } from "../lib/spotify.js";

const KEY = "music-autoplay";
const HEIGHT = 152;
const target = parseSpotify(spotifyUrl);

const readAutoplay = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};

export function MusicProvider({ children }) {
  const wrapRef = useRef(null); // pembungkus player yang tidak pernah dipindah/dihapus
  const mountRef = useRef(null);
  const controllerRef = useRef(null);
  const slotRef = useRef(null); // tempat kosong di kartu Home yang ditimpa player
  const [status, setStatus] = useState(target ? "loading" : "invalid"); // loading | ready | error | invalid
  const [autoplay, setAutoplay] = useState(readAutoplay);

  // Dipakai sebagai ref oleh kartu di Home
  const registerSlot = useCallback((el) => {
    slotRef.current = el;
  }, []);

  // Pasang player Spotify sekali, di level aplikasi
  useEffect(() => {
    if (!target) return;
    const mount = mountRef.current;
    let cancelled = false;
    let controller;

    loadSpotifyApi()
      .then((IFrameAPI) => {
        if (cancelled || !mount) return;
        const el = document.createElement("div");
        mount.appendChild(el);
        IFrameAPI.createController(
          el,
          { uri: target.uri, width: "100%", height: HEIGHT },
          (c) => {
            if (cancelled) {
              c.destroy?.();
              return;
            }
            controller = c;
            controllerRef.current = c;
            setStatus("ready");
          }
        );
      })
      .catch(() => !cancelled && setStatus("error"));

    return () => {
      cancelled = true;
      controller?.destroy?.();
      controllerRef.current = null;
      if (mount) mount.innerHTML = "";
    };
  }, []);

  // Posisikan player: menimpa kartu di Home, atau disembunyikan (tetap berbunyi) di halaman lain
  useEffect(() => {
    let raf;
    const tick = () => {
      const wrap = wrapRef.current;
      const slot = slotRef.current;
      if (wrap) {
        if (slot && target) {
          const r = slot.getBoundingClientRect();
          Object.assign(wrap.style, {
            position: "absolute",
            top: `${r.top + window.scrollY}px`,
            left: `${r.left + window.scrollX}px`,
            bottom: "auto",
            right: "auto",
            width: `${r.width}px`,
            height: `${r.height}px`,
            opacity: "1",
            pointerEvents: "auto",
          });
          wrap.inert = false;
        } else {
          Object.assign(wrap.style, {
            position: "fixed",
            top: "auto",
            left: "auto",
            bottom: "0px",
            right: "0px",
            width: "320px",
            height: `${HEIGHT}px`,
            opacity: "0",
            pointerEvents: "none",
          });
          wrap.inert = true; // tidak bisa difokus lewat keyboard saat tersembunyi
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Simpan pilihan putar otomatis
  useEffect(() => {
    try {
      localStorage.setItem(KEY, autoplay ? "on" : "off");
    } catch {
      /* abaikan */
    }
  }, [autoplay]);

  // Coba putar pada interaksi pertama pengunjung di halaman mana pun (syarat browser)
  useEffect(() => {
    if (!autoplay || status !== "ready") return;
    const start = () => controllerRef.current?.play();
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, [autoplay, status]);

  const value = useMemo(
    () => ({ status, autoplay, setAutoplay, registerSlot }),
    [status, autoplay, registerSlot]
  );

  return (
    <MusicContext.Provider value={value}>
      {children}

      <div
        ref={wrapRef}
        style={{ position: "fixed", bottom: 0, right: 0, opacity: 0, pointerEvents: "none", zIndex: 10 }}
        className="overflow-hidden rounded-2xl"
      >
        <div ref={mountRef} className={status === "error" ? "hidden" : ""} />

        {/* Cadangan kalau skrip Spotify diblokir: iframe embed biasa */}
        {status === "error" && target && (
          <iframe
            title="Spotify player"
            src={`https://open.spotify.com/embed/${target.type}/${target.id}?utm_source=generator`}
            width="100%"
            height={HEIGHT}
            style={{ border: 0 }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        )}
      </div>
    </MusicContext.Provider>
  );
}
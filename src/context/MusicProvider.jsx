import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MusicContext } from "./MusicContext.js";
import { spotifyUrl } from "../data/spotify.js";
import { parseSpotify, loadSpotifyApi } from "../lib/spotify.js";

const HEIGHT = 152;
const target = parseSpotify(spotifyUrl);

export function MusicProvider({ children }) {
  const wrapRef = useRef(null); // pembungkus player yang tidak pernah dipindah/dihapus
  const mountRef = useRef(null);
  const controllerRef = useRef(null);
  const slotRef = useRef(null); // tempat kosong di kartu Home yang ditimpa player
  const [status, setStatus] = useState(target ? "loading" : "invalid"); // loading | ready | error | invalid

  // Dipakai sebagai ref oleh kartu di Home
  const registerSlot = useCallback((el) => {
    slotRef.current = el;
  }, []);

  // Bersihkan pilihan "putar otomatis" lama dari versi sebelumnya
  useEffect(() => {
    try {
      localStorage.removeItem("music-autoplay");
    } catch {
      /* abaikan */
    }
  }, []);

  // Pasang player Spotify sekali, di level aplikasi (tanpa memutar apa pun)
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

  // Posisikan player: menimpa kartu di Home, atau disembunyikan (tetap berbunyi kalau sedang diputar) di halaman lain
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

  const value = useMemo(() => ({ status, registerSlot }), [status, registerSlot]);

  return (
    <MusicContext.Provider value={value}>
      {children}

      <div
        ref={wrapRef}
        style={{ position: "fixed", bottom: 0, right: 0, opacity: 0, pointerEvents: "none", zIndex: 10 }}
        className="overflow-hidden rounded-2xl"
      >
        <div ref={mountRef} className={status === "error" ? "hidden" : ""} />

        {/* Cadangan kalau skrip Spotify diblokir: iframe embed biasa (tanpa autoplay) */}
        {status === "error" && target && (
          <iframe
            title="Spotify player"
            src={`https://open.spotify.com/embed/${target.type}/${target.id}?utm_source=generator`}
            width="100%"
            height={HEIGHT}
            style={{ border: 0 }}
            allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        )}
      </div>
    </MusicContext.Provider>
  );
}
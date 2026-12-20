const API_SRC = "https://open.spotify.com/embed/iframe-api/v1";

// Ambil jenis dan ID dari link Spotify
export function parseSpotify(url) {
  const m = url.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|episode|show|artist)\/([A-Za-z0-9]{22})/
  );
  if (!m) return null;
  const [, type, id] = m;
  return { type, id, uri: `spotify:${type}:${id}` };
}

// Skrip Spotify dimuat sekali untuk seluruh aplikasi
let apiPromise;
export function loadSpotifyApi() {
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = (IFrameAPI) => resolve(IFrameAPI);
      const s = document.createElement("script");
      s.src = API_SRC;
      s.async = true;
      s.onerror = () => {
        apiPromise = undefined;
        reject(new Error("Spotify API failed to load"));
      };
      document.body.appendChild(s);
    });
  }
  return apiPromise;
}
// Membuat link gambar preview dari link deploy sebuah project
const ENDPOINT = "https://api.microlink.io/";

export function previewUrl(url) {
  const params = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    "viewport.width": "1280",
    "viewport.height": "800",
    waitForTimeout: "2000", // beri waktu animasi masuk selesai
  });
  return `${ENDPOINT}?${params}`;
}
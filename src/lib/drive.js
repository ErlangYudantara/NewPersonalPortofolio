import { previewUrl } from "./preview.js";

// Ambil ID file dari berbagai bentuk link Google Drive / Docs
function driveId(url) {
  const m = url.match(/(?:\/d\/|[?&]id=)([A-Za-z0-9_-]{10,})/);
  return m ? m[1] : null;
}

function isDrive(url) {
  try {
    const host = new URL(url).hostname;
    return host === "drive.google.com" || host === "docs.google.com";
  } catch {
    return false;
  }
}

// Link sertifikat -> link gambar
export function certImage(url) {
  if (!url) return null;

  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
    return null;
  }

  if (host === "drive.google.com" || host === "docs.google.com") {
    const id = driveId(url);
    return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000` : null;
  }
  if (/\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(url)) return url; // gambar langsung
  return previewUrl(url); // halaman web biasa: screenshot
}

// Link logo (Drive atau path lokal seperti "/logos/upn.png") -> link gambar
export function logoImage(src) {
  if (!src) return null;
  if (src.startsWith("/")) return src; // file di folder public
  if (isDrive(src)) {
    const id = driveId(src);
    return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w256` : null;
  }
  return src;
}
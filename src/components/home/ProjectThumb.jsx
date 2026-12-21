import { useState } from "react";
import { previewUrl } from "../../lib/preview.js";

export default function ProjectThumb({ project, className = "" }) {
  const { title, url, image, gradient } = project;
  const src = image || (url ? previewUrl(url) : null); // "image" opsional, menimpa preview otomatis
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${gradient} ${className}`}
    >
      {src && !failed && (
        <img
          src={src}
          alt={`Preview of ${title}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
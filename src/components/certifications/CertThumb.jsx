import { useState } from "react";
import { certImage } from "../../lib/drive.js";

export default function CertThumb({ cert, className = "" }) {
  const { title, url, gradient } = cert;
  const src = certImage(url);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${gradient} ${className}`}
    >
      {src && !failed && (
        <img
          src={src}
          alt={`Certificate: ${title}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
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
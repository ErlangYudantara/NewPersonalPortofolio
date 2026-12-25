import { useState } from "react";
import { logoImage } from "../../lib/drive.js";

export default function OrgLogo({ logo, className = "size-12" }) {
  const src = logoImage(logo);
  const [failed, setFailed] = useState(false);

  if (!src || failed) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
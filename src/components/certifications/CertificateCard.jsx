import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import CertThumb from "./CertThumb.jsx";
import { fadeUp, hoverLift } from "../animation/variants.js";

export default function CertificateCard({ cert, wide = false, delay = 0, className = "" }) {
  const { title, issuer, issued, credentialId, gradient, url } = cert;

  return (
    <motion.article
      {...fadeUp(delay)}
      {...hoverLift}
      className={`flex h-full min-w-0 flex-col rounded-[32px] border border-line bg-card/95 p-4 ${className}`}
    >
      <CertThumb
        cert={cert}
        className={wide ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]"}
      />

      <div className="flex min-w-0 flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-sm font-bold text-white`}
          >
            {issuer.trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{issuer}</p>
            <p className="text-xs text-muted">Issued {issued}</p>
          </div>
        </div>

        <h3 className="mt-4 break-words text-xl font-semibold leading-snug">{title}</h3>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
            <span
              title={credentialId ? `ID: ${credentialId}` : undefined}
              className="min-w-0 flex-1 truncate text-muted"
            >
              {credentialId ? `ID: ${credentialId}` : ""}
            </span>

            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium hover:text-accent"
              >
                View
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                />
                <span className="sr-only"> {title} certificate (opens in a new tab)</span>
              </a>
            ) : (
              <span className="shrink-0 text-sm font-medium text-faint">Link soon</span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
import React from "react";
import { cn } from "@/lib/cn";
import type { SupportedLanguageCode } from "@/modules/languages/registry";

export function FlagSvg({
  code,
  className,
}: {
  code: SupportedLanguageCode | string;
  className?: string;
}) {
  const base = cn(
    "inline-block h-5 w-7 shrink-0 overflow-hidden rounded-[5px] border border-slate-200/80 shadow-2xs",
    className
  );

  switch (code) {
    case "ja":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Jepang">
          <rect width="28" height="20" fill="#FFFFFF" />
          <circle cx="14" cy="10" r="5.5" fill="#E11D48" />
        </svg>
      );

    case "en":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Amerika Serikat">
          <rect width="28" height="20" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect
              key={i}
              y={(i * 20) / 13}
              width="28"
              height={20 / 13}
              fill="#DC2626"
            />
          ))}
          <rect width="12.5" height={(7 * 20) / 13} fill="#1D4ED8" />
          <circle cx="3" cy="3" r="0.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="3" r="0.8" fill="#FFFFFF" />
          <circle cx="9.4" cy="3" r="0.8" fill="#FFFFFF" />
          <circle cx="4.6" cy="5.5" r="0.8" fill="#FFFFFF" />
          <circle cx="7.8" cy="5.5" r="0.8" fill="#FFFFFF" />
          <circle cx="3" cy="8" r="0.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="8" r="0.8" fill="#FFFFFF" />
          <circle cx="9.4" cy="8" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case "de":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Jerman">
          <rect width="28" height="6.67" fill="#0F172A" />
          <rect y="6.67" width="28" height="6.67" fill="#DC2626" />
          <rect y="13.33" width="28" height="6.67" fill="#F59E0B" />
        </svg>
      );

    case "fr":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Prancis">
          <rect width="9.33" height="20" fill="#1D4ED8" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#E11D48" />
        </svg>
      );

    case "zh":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Tiongkok">
          <rect width="28" height="20" fill="#DC2626" />
          <polygon
            points="5.5,2.5 6.4,5.1 9.1,5.1 6.9,6.7 7.7,9.3 5.5,7.7 3.3,9.3 4.1,6.7 1.9,5.1 4.6,5.1"
            fill="#FACC15"
          />
          <circle cx="11" cy="3" r="0.85" fill="#FACC15" />
          <circle cx="12.5" cy="5" r="0.85" fill="#FACC15" />
          <circle cx="12.3" cy="7.5" r="0.85" fill="#FACC15" />
          <circle cx="10.8" cy="9.4" r="0.85" fill="#FACC15" />
        </svg>
      );

    case "ko":
    default:
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Bendera Korea Selatan">
          <rect width="28" height="20" fill="#FFFFFF" />
          {/* Taegeuk */}
          <circle cx="14" cy="10" r="4.6" fill="#E11D48" />
          <path
            d="M 9.4 10 A 4.6 4.6 0 0 0 18.6 10 A 2.3 2.3 0 0 1 14 10 A 2.3 2.3 0 0 0 9.4 10 Z"
            fill="#0284C7"
          />
          {/* Empat Trigram ringkas */}
          <g stroke="#0F172A" strokeWidth="1" strokeLinecap="round">
            <line x1="5.5" y1="4.5" x2="8" y2="3" />
            <line x1="6.2" y1="5.7" x2="8.7" y2="4.2" />
            <line x1="20" y1="3" x2="22.5" y2="4.5" />
            <line x1="19.3" y1="4.2" x2="21.8" y2="5.7" />
            <line x1="5.5" y1="15.5" x2="8" y2="17" />
            <line x1="20" y1="17" x2="22.5" y2="15.5" />
          </g>
        </svg>
      );
  }
}

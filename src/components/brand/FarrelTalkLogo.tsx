import React from "react";

interface FarrelTalkLogoProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function FarrelTalkLogo({
  showWordmark = true,
  size = "md",
}: FarrelTalkLogoProps) {
  const iconDim = size === "sm" ? 28 : size === "lg" ? 42 : 34;
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_2px_0_rgba(29,78,216,0.35)]"
      >
        <defs>
          <linearGradient
            id="ft-grad"
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        {/* Wadah gelembung percakapan membulat */}
        <path
          d="M8 6H32C35.3137 6 38 8.68629 38 12V26C38 29.3137 35.3137 32 32 32H17L9 37V32H8C4.68629 32 2 29.3137 2 26V12C2 8.68629 4.68629 6 8 6Z"
          fill="url(#ft-grad)"
        />
        {/* Monogram F geometris untuk Farrel */}
        <path
          d="M14 12.5H27.5V16.5H18.5V19.5H25.5V23.3H18.5V27.5H14V12.5Z"
          fill="#FFFFFF"
        />
        {/* Titik aksen suara / percakapan */}
        <circle cx="28.5" cy="25.5" r="2.2" fill="#BAE6FD" />
      </svg>
      {showWordmark && (
        <span
          className={`font-extrabold tracking-tight text-slate-900 dark:text-white ${textSize}`}
        >
          Farrel<span className="text-[#2563EB]">Talk</span>
        </span>
      )}
    </span>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type MascotMood = "idle" | "happy" | "thinking" | "encouraging";

export interface MascotBubbleProps {
  mood?: MascotMood;
  message: string;
  subMessage?: string;
  className?: string;
  compact?: boolean;
}

const MOOD_STYLES: Record<
  MascotMood,
  { ring: string; bg: string; badge: string; label: string }
> = {
  idle: {
    ring: "border-sky-300 dark:border-sky-700",
    bg: "bg-sky-50 dark:bg-sky-950/40",
    badge: "bg-sky-600 text-white",
    label: "Farel Siap!",
  },
  happy: {
    ring: "border-emerald-300 dark:border-emerald-700",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    badge: "bg-emerald-600 text-white",
    label: "Luar Biasa!",
  },
  thinking: {
    ring: "border-amber-300 dark:border-amber-700",
    bg: "bg-amber-50 dark:bg-amber-950/40",
    badge: "bg-amber-500 text-white",
    label: "Tips FarrelBot",
  },
  encouraging: {
    ring: "border-rose-300 dark:border-rose-700",
    bg: "bg-rose-50 dark:bg-rose-950/40",
    badge: "bg-rose-600 text-white",
    label: "Semangat!",
  },
};

function MascotAvatar({ mood }: { mood: MascotMood }) {
  return (
    <motion.div
      animate={
        mood === "happy"
          ? { y: [0, -6, 0] }
          : mood === "thinking"
          ? { rotate: [0, -4, 4, 0] }
          : { y: [0, -2, 0] }
      }
      transition={{ duration: mood === "happy" ? 0.9 : 2.6, repeat: Infinity }}
      className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-md"
    >
      <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
        {/* Telinga maskot FarrelBot */}
        <circle cx="16" cy="18" r="7" fill="#38BDF8" />
        <circle cx="48" cy="18" r="7" fill="#38BDF8" />
        {/* Wajah */}
        <circle cx="32" cy="34" r="22" fill="#FFFFFF" />
        {/* Mata berdasarkan ekspresi */}
        {mood === "happy" ? (
          <>
            <path d="M21 31 Q25 26 29 31" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M35 31 Q39 26 43 31" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : mood === "thinking" ? (
          <>
            <circle cx="24" cy="30" r="3" fill="#0F172A" />
            <circle cx="40" cy="28" r="3.4" fill="#0F172A" />
            <path d="M36 22 L44 20" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : mood === "encouraging" ? (
          <>
            <circle cx="24" cy="30" r="3.2" fill="#0F172A" />
            <circle cx="40" cy="30" r="3.2" fill="#0F172A" />
            <circle cx="18" cy="36" r="3" fill="#FDA4AF" />
            <circle cx="46" cy="36" r="3" fill="#FDA4AF" />
          </>
        ) : (
          <>
            <circle cx="24" cy="30" r="3.2" fill="#0F172A" />
            <circle cx="40" cy="30" r="3.2" fill="#0F172A" />
            <circle cx="25" cy="29" r="1" fill="#FFFFFF" />
            <circle cx="41" cy="29" r="1" fill="#FFFFFF" />
          </>
        )}
        {/* Mulut / Paruh ramah */}
        {mood === "happy" ? (
          <path d="M24 39 Q32 48 40 39" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
        ) : mood === "thinking" ? (
          <path d="M27 42 Q32 40 37 42" stroke="#D97706" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M26 39 Q32 45 38 39" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </motion.div>
  );
}

export function MascotBubble({
  mood = "idle",
  message,
  subMessage,
  className,
  compact = false,
}: MascotBubbleProps) {
  const style = MOOD_STYLES[mood];

  return (
    <div
      className={cn(
        "flex items-start gap-3.5 rounded-3xl border-2 p-4",
        style.ring,
        style.bg,
        compact && "p-3",
        className
      )}
    >
      <MascotAvatar mood={mood} />
      <div className="min-w-0 flex-1">
        <span
          className={cn(
            "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide",
            style.badge
          )}
        >
          {style.label}
        </span>
        <p className="mt-1.5 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
          {message}
        </p>
        {subMessage && (
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {subMessage}
          </p>
        )}
      </div>
    </div>
  );
}

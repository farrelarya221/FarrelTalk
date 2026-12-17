"use client";

import React from "react";
import { motion } from "framer-motion";
import { SpeakerHigh, Gauge } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface VoiceVisualizerProps {
  isActive: boolean;
  rate?: 1.0 | 0.75;
  onToggleRate?: () => void;
  onPlay?: () => void;
  playLabel?: string;
  disabled?: boolean;
  remainingPlays?: number | null;
  className?: string;
}

const BARS = [0.45, 0.85, 1.0, 0.7, 0.95, 0.6, 0.4];

export function VoiceVisualizer({
  isActive,
  rate = 1.0,
  onToggleRate,
  onPlay,
  playLabel = "Putar Audio",
  disabled = false,
  remainingPlays = null,
  className,
}: VoiceVisualizerProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {onPlay && (
          <button
            type="button"
            disabled={disabled}
            onClick={onPlay}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border-b-4 border-sky-800 bg-sky-600 px-4 py-2 text-sm font-bold text-white transition active:translate-y-[2px] active:border-b-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SpeakerHigh size={20} weight="fill" />
            <span>{playLabel}</span>
          </button>
        )}

        {/* 7 Batang Gelombang Audio */}
        <div
          aria-hidden="true"
          className="flex h-10 items-center gap-1.5 px-2"
        >
          {BARS.map((peak, idx) => (
            <motion.span
              key={idx}
              className={cn(
                "w-1.5 rounded-full",
                isActive
                  ? "bg-sky-600 dark:bg-sky-400"
                  : "bg-slate-300 dark:bg-slate-600"
              )}
              animate={
                isActive
                  ? {
                      height: [
                        `${Math.round(peak * 14)}px`,
                        `${Math.round(peak * 36)}px`,
                        `${Math.round(peak * 12)}px`,
                      ],
                    }
                  : { height: `${Math.round(peak * 14)}px` }
              }
              transition={
                isActive
                  ? {
                      duration: 0.65,
                      repeat: Infinity,
                      delay: idx * 0.08,
                      ease: "easeInOut",
                    }
                  : { duration: 0.2 }
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {remainingPlays !== null && (
          <span className="rounded-lg bg-amber-100 px-2.5 py-1 font-mono text-xs font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
            Sisa putar: {remainingPlays}x
          </span>
        )}
        {onToggleRate && (
          <button
            type="button"
            onClick={onToggleRate}
            className={cn(
              "flex min-h-[44px] items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition",
              rate === 0.75
                ? "border-sky-600 bg-sky-100 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300"
                : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
            )}
          >
            <Gauge size={16} weight="bold" />
            <span className="font-mono">{rate === 0.75 ? "0.75x" : "1.0x"}</span>
          </button>
        )}
      </div>
    </div>
  );
}

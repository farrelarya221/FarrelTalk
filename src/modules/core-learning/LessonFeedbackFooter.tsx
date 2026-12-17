"use client";

import React from "react";
import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { cn } from "@/lib/cn";

export interface FeedbackState {
  status: "neutral" | "correct" | "incorrect";
  correctAnswer?: string;
  explanation?: string;
  extraNote?: string;
}

export function LessonFeedbackFooter({
  feedback,
  canCheck,
  checking,
  onCheck,
  onNext,
  nextLabel,
}: {
  feedback: FeedbackState;
  canCheck: boolean;
  checking: boolean;
  onCheck: () => void;
  onNext: () => void;
  nextLabel?: string;
}) {
  const isNeutral = feedback.status === "neutral";
  const isCorrect = feedback.status === "correct";
  const isIncorrect = feedback.status === "incorrect";

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t-2 transition-colors",
        isNeutral &&
          "border-slate-200 bg-[var(--bg-surface)] dark:border-slate-800",
        isCorrect &&
          "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/90",
        isIncorrect &&
          "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/90"
      )}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        {isNeutral ? (
          <div className="hidden text-xs font-semibold text-slate-500 dark:text-slate-400 sm:block">
            Shortcut: angka <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono dark:bg-slate-800">1-4</kbd> pilih •{" "}
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono dark:bg-slate-800">Enter</kbd> periksa
          </div>
        ) : (
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <CheckCircle
                size={28}
                weight="fill"
                className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
              />
            ) : (
              <XCircle
                size={28}
                weight="fill"
                className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400"
              />
            )}
            <div className="space-y-0.5">
              <div
                className={cn(
                  "text-base font-extrabold",
                  isCorrect
                    ? "text-emerald-800 dark:text-emerald-300"
                    : "text-rose-800 dark:text-rose-300"
                )}
              >
                {isCorrect ? "Jawaban Benar! Keren!" : "Belum Tepat"}
              </div>
              {isIncorrect && feedback.correctAnswer && (
                <div className="text-xs font-bold text-rose-700 dark:text-rose-200">
                  Jawaban benar: <span className="underline">{feedback.correctAnswer}</span>
                </div>
              )}
              {feedback.explanation && (
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {feedback.explanation}
                </p>
              )}
              {feedback.extraNote && (
                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  {feedback.extraNote}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="shrink-0 sm:min-w-[180px]">
          {isNeutral ? (
            <Button3D
              fullWidth
              size="lg"
              disabled={!canCheck || checking}
              onClick={onCheck}
            >
              {checking ? "Memeriksa..." : "Periksa"}
            </Button3D>
          ) : isCorrect ? (
            <Button3D variant="success" fullWidth size="lg" onClick={onNext}>
              {nextLabel ?? "Lanjut"}
            </Button3D>
          ) : (
            <Button3D variant="danger" fullWidth size="lg" onClick={onNext}>
              {nextLabel ?? "Mengerti & Lanjut"}
            </Button3D>
          )}
        </div>
      </div>
    </div>
  );
}

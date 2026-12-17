"use client";

import React from "react";
import {
  parseFlashcardMeta,
  POS_LABELS_ID,
  REGISTER_LABELS_ID,
} from "@/lib/vocab-meta";

interface VocabMetaBadgesProps {
  languageCode: string;
  pos?: string | null;
  metaJson?: unknown;
  compact?: boolean;
}

export function VocabMetaBadges({
  languageCode,
  pos,
  metaJson,
  compact = false,
}: VocabMetaBadgesProps) {
  const meta = parseFlashcardMeta(metaJson);
  const posLabel = pos ? POS_LABELS_ID[pos.toLowerCase()] ?? pos : null;

  if (!posLabel && !meta) return null;

  const badgeBase = compact
    ? "rounded-lg border px-1.5 py-0.5 text-[10px] font-bold"
    : "rounded-lg border px-2 py-0.5 text-[11px] font-bold";

  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1">
      {posLabel && (
        <span
          className={`${badgeBase} border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300`}
        >
          {posLabel}
        </span>
      )}

      {/* Korea: Bentuk kamus (-다), bentuk sopan (-아요/어요), register */}
      {languageCode === "ko" && meta?.dictForm && (
        <span
          className={`${badgeBase} border-sky-200 bg-sky-50 font-korean text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300`}
        >
          Kamus: {meta.dictForm}
        </span>
      )}
      {languageCode === "ko" && meta?.politeForm && (
        <span
          className={`${badgeBase} border-emerald-200 bg-emerald-50 font-korean text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300`}
        >
          Sopan: {meta.politeForm}
        </span>
      )}
      {languageCode === "ko" && meta?.register && (
        <span
          className={`${badgeBase} border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300`}
        >
          {REGISTER_LABELS_ID[meta.register] ?? meta.register}
        </span>
      )}

      {/* Jepang: Furigana (Hiragana) */}
      {languageCode === "ja" && meta?.furigana && (
        <span
          className={`${badgeBase} border-rose-200 bg-rose-50 font-japanese text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300`}
        >
          Furigana: {meta.furigana}
        </span>
      )}

      {/* Mandarin: Kata satuan (Measure Word / 量词) */}
      {languageCode === "zh" && meta?.measureWord && (
        <span
          className={`${badgeBase} border-red-200 bg-red-50 font-chinese text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300`}
        >
          Satuan: {meta.measureWord}
        </span>
      )}

      {/* Jerman & Prancis: Artikel gender + bentuk jamak */}
      {(languageCode === "de" || languageCode === "fr") && meta?.article && (
        <span
          className={`${badgeBase} border-amber-200 bg-amber-50 font-mono text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300`}
        >
          Artikel: {meta.article}
        </span>
      )}
      {(languageCode === "de" || languageCode === "fr") && meta?.plural && (
        <span
          className={`${badgeBase} border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300`}
        >
          Jamak: {meta.plural}
        </span>
      )}

      {/* Inggris: Irregular verb V1 / V2 / V3 */}
      {languageCode === "en" && meta?.irregular && (
        <span
          className={`${badgeBase} border-blue-200 bg-blue-50 font-mono text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300`}
        >
          {meta.irregular.v1} → {meta.irregular.v2} → {meta.irregular.v3}
        </span>
      )}
    </div>
  );
}

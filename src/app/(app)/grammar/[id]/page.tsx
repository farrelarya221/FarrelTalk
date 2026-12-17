"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CheckCircle,
  Gauge,
  SpeakerHigh,
  XCircle,
} from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { triggerHaptic } from "@/lib/haptics";
import { Button3D } from "@/components/ui/Button3D";
import { Skeleton } from "@/components/ui/Skeleton";

interface GrammarDetail {
  id: string;
  languageCode: string;
  levelCode: string;
  pattern: string;
  title: string;
  summary: string;
  honorificsJson: {
    banmal?: string;
    haeyoche?: string;
    hasipsioche?: string;
  } | null;
  examplesJson: Array<{
    native: string;
    reading?: string;
    pronunciationNote?: string;
    translation: string;
    audioUrl?: string;
  }>;
  quickChecksJson: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export default function GrammarDetailPage() {
  const params = useParams<{ id: string }>();
  const [answers, setAnswers] = useState<
    Record<number, { selectedIndex: number; isCorrect: boolean; explanation: string }>
  >({});

  const { data, isLoading } = useQuery<{ item: GrammarDetail }>({
    queryKey: ["grammar-detail", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/curriculum/grammar/${params.id}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message ?? "Gagal memuat tata bahasa.");
      }
      return json.data;
    },
  });

  const handleCheckGrammar = async (qIdx: number, optIdx: number) => {
    triggerHaptic(10);
    const res = await fetch(
      `/api/curriculum/grammar-points/${params.id}/check`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionIndex: qIdx, selectedIndex: optIdx }),
      }
    );
    const json = await res.json();
    if (res.ok && json.success) {
      if (json.data.isCorrect) audioService.playSuccess();
      else audioService.playError();
      setAnswers((prev) => ({
        ...prev,
        [qIdx]: {
          selectedIndex: optIdx,
          isCorrect: json.data.isCorrect,
          explanation: json.data.explanation,
        },
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  const item = data?.item;
  if (!item) {
    return (
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-8 text-center">
        Materi tata bahasa tidak ditemukan.
      </div>
    );
  }

  const lang = getLanguageConfig(item.languageCode);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/grammar"
        className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-600 hover:text-slate-900 dark:text-slate-300"
      >
        <ArrowLeft size={18} weight="bold" />
        <span>Kembali ke Daftar Tata Bahasa</span>
      </Link>

      <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-extrabold text-sky-800">
          <FlagSvg code={lang.code} />
          {item.levelCode.replace(/_/g, " ")}
        </span>
        <h1
          className={`mt-3 text-3xl font-black text-slate-900 dark:text-white ${lang.fontClass}`}
        >
          {item.pattern}
        </h1>
        <h2 className="mt-1 text-base font-extrabold text-[#3B82F6]">
          {item.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.summary}
        </p>
      </div>

      {/* Tabel Perbandingan Kesopanan Korea */}
      {item.honorificsJson && (
        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Perbandingan Tingkat Kesopanan Korea (Honorifics)
          </h3>
          <div className="mt-4 overflow-hidden rounded-2xl border-2 border-slate-200/90 dark:border-slate-700">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-black uppercase text-slate-500 dark:bg-slate-800">
                <tr>
                  <th className="px-4 py-3">Tingkat</th>
                  <th className="px-4 py-3">Bentuk / Pola</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                <tr>
                  <td className="px-4 py-3 font-extrabold text-rose-600">
                    Banmal (Akrab)
                  </td>
                  <td className="px-4 py-3 font-korean font-bold text-slate-900 dark:text-white">
                    {item.honorificsJson.banmal}
                  </td>
                </tr>
                <tr className="bg-sky-50/40 dark:bg-sky-950/20">
                  <td className="px-4 py-3 font-extrabold text-[#0284C7]">
                    Haeyoche (-아/어요)
                  </td>
                  <td className="px-4 py-3 font-korean font-bold text-slate-900 dark:text-white">
                    {item.honorificsJson.haeyoche}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-extrabold text-indigo-700 dark:text-indigo-400">
                    Hasipsioche (-습니다/ㅂ니다)
                  </td>
                  <td className="px-4 py-3 font-korean font-bold text-slate-900 dark:text-white">
                    {item.honorificsJson.hasipsioche}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contoh Kalimat Ber-Audio */}
      <div className="space-y-3 rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-black text-slate-900 dark:text-white">
          Contoh Kalimat Ber-Audio
        </h3>
        {item.examplesJson.map((ex, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <div
                className={`text-xl font-bold text-slate-900 dark:text-white ${lang.fontClass}`}
              >
                {ex.native}
              </div>
              {ex.reading && (
                <div className="font-mono text-xs text-slate-500">
                  {ex.reading}
                </div>
              )}
              {ex.pronunciationNote && (
                <div className="inline-block rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
                  Catatan Bunyi: {ex.pronunciationNote}
                </div>
              )}
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                “{ex.translation}”
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button3D
                variant="cyan"
                size="xs"
                onClick={() =>
                  speakText(ex.native, {
                    lang: lang.speechLang,
                    rate: 1.0,
                    audioUrl: ex.audioUrl,
                  })
                }
              >
                <SpeakerHigh size={14} weight="fill" /> 1.0x
              </Button3D>
              <Button3D
                variant="white"
                size="xs"
                onClick={() =>
                  speakText(ex.native, {
                    lang: lang.speechLang,
                    rate: 0.75,
                    audioUrl: ex.audioUrl,
                  })
                }
              >
                <Gauge size={14} weight="bold" /> 0.75x
              </Button3D>
            </div>
          </div>
        ))}
      </div>

      {/* Cek Pemahaman Instan (/api/curriculum/grammar-points/:id/check) */}
      {item.quickChecksJson.length > 0 && (
        <div className="space-y-4 rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Cek Pemahaman Instan
          </h3>
          {item.quickChecksJson.map((q, qIdx) => {
            const res = answers[qIdx];
            const answered = Boolean(res);
            return (
              <div
                key={qIdx}
                className="rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = res?.selectedIndex === optIdx;
                    const isRight = optIdx === q.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleCheckGrammar(qIdx, optIdx)}
                        className={`min-h-[44px] rounded-xl border-2 px-4 py-2 text-left text-sm font-bold transition ${
                          answered && isRight
                            ? "border-[#059669] bg-emerald-50 text-emerald-800"
                            : isPicked && !isRight
                            ? "border-[#E11D48] bg-rose-50 text-rose-800"
                            : "border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {res && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs font-bold ${
                      res.isCorrect
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {res.isCorrect ? (
                      <CheckCircle size={18} weight="fill" className="shrink-0" />
                    ) : (
                      <XCircle size={18} weight="fill" className="shrink-0" />
                    )}
                    <span>{res.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

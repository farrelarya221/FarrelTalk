"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  Compass,
  PenNib,
  SpeakerHigh,
  Sparkle,
} from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { speakText } from "@/lib/speech";
import { triggerSuccessHaptic } from "@/lib/haptics";
import { cn } from "@/lib/cn";

interface PlacementQuestion {
  id: string;
  sourceType: "EXERCISE" | "EXAM_QUESTION";
  stage: 1 | 2 | 3;
  levelCode: string;
  levelTitle: string;
  question: string;
  passage?: string;
  targetText?: string;
  romanization?: string;
  audioText?: string;
  options: Array<{ id: string; label: string }>;
}

interface PlacementResult {
  earlyStopped: boolean;
  suggestScriptStudio: boolean;
  recommendedLevel: string;
  recommendedLevelTitle: string;
  firstLevelCode: string;
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  breakdown: Array<{
    stage: number;
    label: string;
    correct: number;
    total: number;
  }>;
}

export default function PlacementRunnerPage() {
  const params = useParams<{ langCode: string }>();
  const langCode = params?.langCode ?? "ko";
  const lang = getLanguageConfig(langCode);

  const [questions, setQuestions] = useState<PlacementQuestion[]>([]);
  const [firstLevelCode, setFirstLevelCode] = useState<string>("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setResult(null);
    setAnswers({});
    setCurrentIdx(0);

    fetch("/api/placement/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ languageCode: lang.code }),
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json?.error?.message ?? "Gagal memuat soal tes penempatan.");
        }
        if (active) {
          setQuestions(json.data.questions ?? []);
          setFirstLevelCode(json.data.firstLevelCode ?? "");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Terjadi kesalahan jaringan.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [lang.code]);

  const currentQuestion = questions[currentIdx] ?? null;
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion || submitting) return;
    audioService.playPop();
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleNextOrSubmit = async () => {
    if (!currentQuestion || !selectedOption || submitting) return;

    const isEndOfStage1 =
      currentQuestion.stage === 1 &&
      (questions[currentIdx + 1]?.stage ?? 0) > 1;
    const isLastQuestion = currentIdx >= questions.length - 1;

    if (isEndOfStage1 && !isLastQuestion) {
      setSubmitting(true);
      try {
        const res = await fetch("/api/placement/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            languageCode: lang.code,
            answers,
            checkEarlyStop: true,
          }),
        });
        const json = await res.json();
        if (res.ok && json.success) {
          if (json.data.earlyStopped) {
            audioService.playLevelUp();
            triggerSuccessHaptic();
            setResult(json.data);
            return;
          }
          setCurrentIdx((idx) => idx + 1);
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!isLastQuestion) {
      audioService.playCardSlide();
      setCurrentIdx((idx) => idx + 1);
      return;
    }

    // Kirim hasil akhir ke server
    setSubmitting(true);
    try {
      const res = await fetch("/api/placement/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          languageCode: lang.code,
          answers,
          checkEarlyStop: false,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message ?? "Gagal menilai tes penempatan.");
        return;
      }
      audioService.playFanfare();
      triggerSuccessHaptic();
      setResult(json.data);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Tes Penempatan", href: "/placement" },
            { label: lang.name },
          ]}
        />
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-72 w-full rounded-3xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Tes Penempatan", href: "/placement" },
            { label: lang.name },
          ]}
        />
        <MascotBubble mood="encouraging" message={error} />
      </div>
    );
  }

  // Tampilan Hasil Tes (Bagian 2.4)
  if (result) {
    const recFirstLevel = result.firstLevelCode || firstLevelCode;
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Tes Penempatan", href: "/placement" },
            { label: `Hasil · ${lang.name}` },
          ]}
        />

        <MascotBubble
          mood="happy"
          message={
            result.earlyStopped
              ? `Fondasi adalah kunci! FarrelBot menyarankan kamu memulai dari ${lang.scriptTitle} dan ${result.recommendedLevelTitle}.`
              : `Keren! Berdasarkan hasil tes adaptifmu, level paling pas untuk memulai adalah ${result.recommendedLevelTitle}.`
          }
          subMessage={
            result.earlyStopped
              ? "Tes dihentikan lebih awal di Tahap 1 agar kamu tidak terbebani materi tingkat lanjut sebelum pondasi aksara & kosakata dasar kuat."
              : `Skor total: ${result.correctCount}/${result.totalQuestions} benar (${result.scorePercent}%).`
          }
        />

        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <FlagSvg code={lang.code} className="h-6 w-9" />
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Rekomendasi Level FarrelTalk
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  {result.recommendedLevelTitle}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-extrabold text-emerald-700">
              <Sparkle size={14} weight="fill" /> {result.scorePercent}% Akurasi
            </span>
          </div>

          {/* Rincian Skor Per Tahap */}
          <div className="mt-4 space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Rincian Skor per Tahap
            </div>
            {result.breakdown.map((b) => {
              const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
              return (
                <div
                  key={b.stage}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-100">
                    <span>{b.label}</span>
                    <span className="font-mono text-[#2563EB] dark:text-sky-400">
                      {b.correct}/{b.total} benar ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Primer & Sekunder */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/curriculum?lang=${lang.code}&level=${encodeURIComponent(
                result.recommendedLevel
              )}`}
              prefetch={true}
              className="flex-1"
            >
              <Button3D variant="blue" fullWidth size="md">
                Mulai di {result.recommendedLevel.replace(/_/g, " ")}{" "}
                <ArrowRight size={16} weight="bold" />
              </Button3D>
            </Link>

            <Link
              href={`/curriculum?lang=${lang.code}&level=${encodeURIComponent(
                recFirstLevel
              )}`}
              prefetch={true}
              className="flex-1"
            >
              <Button3D variant="white" fullWidth size="md">
                Tetap Mulai dari Level 1
              </Button3D>
            </Link>
          </div>

          {result.suggestScriptStudio && (
            <Link
              href={lang.scriptRoute}
              prefetch={true}
              className="mt-3 block"
            >
              <Button3D variant="cyan" fullWidth size="sm">
                <PenNib size={16} weight="bold" /> Mulai dari {lang.scriptTitle} Dulu
              </Button3D>
            </Link>
          )}
        </div>
      </div>
    );
  }

  const progressPct =
    questions.length > 0
      ? Math.round(((currentIdx + 1) / questions.length) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Tes Penempatan", href: "/placement" },
          { label: lang.name },
        ]}
      />

      {/* Header Progres */}
      <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span className="flex items-center gap-2 text-slate-800 dark:text-white">
            <FlagSvg code={lang.code} />
            <Compass size={16} weight="fill" className="text-[#2563EB]" />
            <span>
              Tahap {currentQuestion?.stage ?? 1} dari 3 ·{" "}
              {currentQuestion?.levelCode.replace(/_/g, " ")}
            </span>
          </span>
          <span className="font-mono text-[#2563EB]">
            Soal {currentIdx + 1} / {questions.length}
          </span>
        </div>
        <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Kartu Soal Aktif */}
      {currentQuestion && (
        <div className="space-y-5 rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-3">
            <h1 className="text-lg font-black leading-snug text-slate-900 dark:text-white">
              {currentQuestion.question}
            </h1>

            {currentQuestion.passage && (
              <div
                className={cn(
                  "rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-4 text-base font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white",
                  lang.fontClass
                )}
              >
                {currentQuestion.passage}
              </div>
            )}

            {currentQuestion.targetText && !currentQuestion.audioText && (
              <div className="rounded-2xl border-2 border-sky-200/80 bg-sky-50/70 p-4 text-center dark:border-sky-900 dark:bg-sky-950/30">
                <div
                  className={cn(
                    "text-2xl font-black text-slate-900 dark:text-white",
                    lang.fontClass
                  )}
                >
                  {currentQuestion.targetText}
                </div>
                {currentQuestion.romanization && (
                  <div className="mt-1 font-mono text-xs font-semibold text-slate-500">
                    {currentQuestion.romanization}
                  </div>
                )}
              </div>
            )}

            {currentQuestion.audioText && (
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                <Button3D
                  variant="blue"
                  size="sm"
                  onClick={() =>
                    speakText(currentQuestion.audioText!, {
                      lang: lang.speechLang,
                      rate: 0.95,
                    })
                  }
                >
                  <SpeakerHigh size={16} weight="fill" /> Putar Audio ({lang.speechLang})
                </Button3D>
                <span className="text-xs font-bold text-blue-900/80 dark:text-blue-200">
                  Dengarkan audio lalu pilih jawaban yang paling sesuai.
                </span>
              </div>
            )}
          </div>

          {/* Pilihan Jawaban */}
          <div className="grid gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={cn(
                    "flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-sm font-bold transition",
                    isSelected
                      ? "border-[#2563EB] bg-blue-50 text-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
                      : "border-slate-200/90 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold",
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                      )}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className={lang.fontClass}>{opt.label}</span>
                  </span>
                  {isSelected && (
                    <CheckCircle size={20} weight="fill" className="shrink-0 text-[#2563EB]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <Button3D
              variant="blue"
              size="md"
              disabled={!selectedOption || submitting}
              onClick={handleNextOrSubmit}
            >
              {submitting
                ? "Mengevaluasi..."
                : currentIdx >= questions.length - 1
                ? "Lihat Rekomendasi Level"
                : "Soal Berikutnya"}{" "}
              <ArrowRight size={16} weight="bold" />
            </Button3D>
          </div>
        </div>
      )}
    </div>
  );
}

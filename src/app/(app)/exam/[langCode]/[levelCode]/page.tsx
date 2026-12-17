"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Flag,
  GridFour,
  PaperPlaneTilt,
  ShieldCheck,
  TrendDown,
  TrendUp,
  UserPlus,
  XCircle,
} from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { triggerHaptic, triggerRewardHaptic } from "@/lib/haptics";
import { Button3D } from "@/components/ui/Button3D";
import { VoiceVisualizer } from "@/components/ui/VoiceVisualizer";
import { Dialog, DialogContent } from "@/components/ui/Dialog";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";

interface ExamQuestionItem {
  id: string;
  section: "LISTENING" | "READING" | "WRITING" | "SPEAKING";
  order: number;
  promptJson: {
    instruction?: string;
    passage?: string;
    question: string;
    audioPlayLimit?: number;
  };
  optionsJson: Array<{ id: string; label: string }>;
  audioUrl?: string | null;
  imageUrl?: string | null;
}

interface ExamHistoryPayload {
  isGuest?: boolean;
  level: {
    id: string;
    code: string;
    title: string;
    description: string;
    languageCode: string;
    questionCount: number;
    examConfig: {
      durationMinutes: number;
      sections: string[];
      totalQuestions?: number;
      maxScore: number;
      passThreshold: number;
    };
  };
  attempts: Array<{
    id: string;
    status: string;
    startedAt: string;
    totalScore: number | null;
    isPassed: boolean | null;
  }>;
}

interface ExamResultPayload {
  attempt: {
    id: string;
    status: string;
    totalScore: number;
    scoreDelta: number | null;
    previousScore: number | null;
    isPassed: boolean;
    reading_score: number;
    listening_score: number;
    writing_score: number;
    speaking_score: number;
    scoresBySection: Record<
      string,
      { score: number; maxScore: number; correct: number; total: number }
    >;
  };
  level: { title: string; code: string; languageCode: string };
  examConfig: { maxScore: number; passThreshold: number };
  review: Array<{
    id: string;
    section: string;
    order: number;
    promptJson: { instruction?: string; passage?: string; question: string };
    optionsJson: Array<{ id: string; label: string }>;
    selectedOptionId: string | null;
    correctOptionId: string;
    isCorrect: boolean;
    explanation: string;
  }>;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export default function ExamSimulationPage() {
  const params = useParams<{ langCode: string; levelCode: string }>();
  const queryClient = useQueryClient();
  const lang = getLanguageConfig(params.langCode);

  const [stage, setStage] = useState<"pre" | "active" | "result">("pre");
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<ExamQuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [audioPlays, setAudioPlays] = useState<Record<string, number>>({});
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(3000);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authNeeded, setAuthNeeded] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [resultData, setResultData] = useState<ExamResultPayload | null>(null);
  const [onlyWrongFilter, setOnlyWrongFilter] = useState(false);

  const { data: historyData, isLoading, refetch } = useQuery<ExamHistoryPayload>({
    queryKey: ["exam-history", params.levelCode],
    queryFn: async () => {
      const res = await fetch(`/api/exams/history/${params.levelCode}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message ?? "Gagal memuat info ujian.");
      }
      return json.data;
    },
  });

  useEffect(() => {
    if (stage !== "active") return;
    if (remainingSeconds <= 0) {
      handleSubmitExam();
      return;
    }
    const id = setInterval(() => {
      setRemainingSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, remainingSeconds]);

  const handleStartExam = async () => {
    setStarting(true);
    setAuthNeeded(false);
    try {
      const res = await fetch("/api/exams/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          langCode: params.langCode,
          levelCode: params.levelCode,
        }),
      });
      const json = await res.json();
      if (res.status === 401) {
        setAuthNeeded(true);
        return;
      }
      if (!res.ok || !json.success) {
        alert(json?.error?.message ?? "Gagal memulai ujian.");
        return;
      }

      audioService.playWhoosh();
      setAttemptId(json.data.attemptId);
      setQuestions(json.data.questions);
      setAnswers({});
      setFlagged({});
      setAudioPlays({});
      setCurrentIdx(0);
      setRemainingSeconds((json.data.examConfig?.durationMinutes ?? 50) * 60);
      setStage("active");
    } finally {
      setStarting(false);
    }
  };

  const loadResultById = async (id: string) => {
    const res = await fetch(`/api/exams/result/${id}`);
    const json = await res.json();
    if (res.ok && json.success) {
      setResultData(json.data);
      setStage("result");
      if (json.data.attempt.isPassed) {
        audioService.playFanfare();
        triggerRewardHaptic();
      } else {
        audioService.playPop();
      }
    }
  };

  const handleSubmitExam = async () => {
    if (!attemptId || submitting) return;
    setSubmitting(true);
    setConfirmSubmitOpen(false);
    try {
      const res = await fetch("/api/exams/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId, answers }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        queryClient.invalidateQueries({ queryKey: ["exam-history", params.levelCode] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
        await loadResultById(attemptId);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const filteredReview = useMemo(() => {
    if (!resultData) return [];
    return onlyWrongFilter
      ? resultData.review.filter((r) => !r.isCorrect)
      : resultData.review;
  }, [resultData, onlyWrongFilter]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
        <Skeleton className="h-12 w-52" />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  // ==================== TAHAP 1: LAYAR PRA-UJIAN ====================
  if (stage === "pre") {
    const lvl = historyData?.level;
    const cfg = lvl?.examConfig;

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <Link
          href="/exam"
          className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-600 hover:text-slate-900 dark:text-slate-300"
        >
          <ArrowLeft size={18} weight="bold" />
          <span>Kembali ke Pusat Ujian</span>
        </Link>

        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-extrabold text-blue-800">
              <FlagSvg code={lang.code} />
              {lvl?.code.replace(/_/g, " ")}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700">
              <ShieldCheck size={14} weight="fill" /> 100% Gratis Terbuka
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            Simulasi Ujian {lvl?.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            {lvl?.description}
          </p>

          {cfg && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center dark:bg-slate-800">
                <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
                  {cfg.durationMinutes} mnt
                </div>
                <div className="text-[11px] font-bold text-slate-500">Batas Waktu</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center dark:bg-slate-800">
                <div className="font-mono text-xl font-black text-[#0284C7]">
                  {lvl?.questionCount ?? 0} Soal
                </div>
                <div className="text-[11px] font-bold text-slate-500">
                  Format {cfg.totalQuestions ? `(${cfg.totalQuestions} CBT)` : "CBT"}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center dark:bg-slate-800">
                <div className="font-mono text-xl font-black text-[#059669]">
                  {cfg.passThreshold} / {cfg.maxScore}
                </div>
                <div className="text-[11px] font-bold text-slate-500">Ambang Lulus</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center dark:bg-slate-800">
                <div className="font-mono text-xs font-black text-slate-900 dark:text-white">
                  {cfg.sections.join(" · ")}
                </div>
                <div className="mt-1 text-[11px] font-bold text-slate-500">Bagian Ujian</div>
              </div>
            </div>
          )}

          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900">
            <strong>Aturan Mode CBT:</strong> Kamus dan bantuan hint dikunci selama ujian berlangsung. Pada soal <strong>Listening</strong>, audio dibatasi maksimal <strong>2 kali putar</strong> seperti ujian resmi TOPIK &amp; EPS-TOPIK.
          </div>

          {authNeeded && (
            <div className="mt-4 rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
              <div className="text-sm font-black text-blue-950">
                Masuk Akun Gratis untuk Menyimpan Riwayat Skor CBT
              </div>
              <p className="mt-0.5 text-xs text-blue-800">
                Daftar akun gratis atau gunakan Akun Demo sekali klik untuk langsung memulai simulasi ujian.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button3D
                  variant="emerald"
                  size="sm"
                  onClick={async () => {
                    await signIn("credentials", {
                      email: "demo@merantalk.id",
                      password: "password123",
                      redirect: false,
                    });
                    await refetch();
                    handleStartExam();
                  }}
                >
                  Masuk Instan Akun Demo &amp; Mulai
                </Button3D>
                <Link href="/register">
                  <Button3D variant="blue" size="sm">
                    <UserPlus size={15} weight="bold" /> Daftar Akun Gratis
                  </Button3D>
                </Link>
              </div>
            </div>
          )}

          <div className="mt-6">
            <Button3D
              variant="blue"
              size="lg"
              fullWidth
              disabled={starting}
              onClick={handleStartExam}
            >
              {starting
                ? "Menyiapkan Paket Soal CBT..."
                : "Mulai Simulasi Ujian Sekarang (Gratis)"}
            </Button3D>
          </div>
        </div>

        {/* Riwayat Percobaan Sebelumnya */}
        {historyData && historyData.attempts.length > 0 && (
          <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-black text-slate-900 dark:text-white">
              Riwayat Percobaan Sebelumnya
            </h2>
            <div className="mt-3 space-y-2.5">
              {historyData.attempts.map((att) => (
                <div
                  key={att.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          att.isPassed
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {att.isPassed ? "LULUS" : "BELUM LULUS"}
                      </span>
                      <span className="font-mono text-sm font-black text-slate-900 dark:text-white">
                        Skor {att.totalScore ?? 0}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {new Date(att.startedAt).toLocaleString("id-ID")}
                    </div>
                  </div>
                  <Button3D
                    variant="white"
                    size="sm"
                    onClick={() => loadResultById(att.id)}
                  >
                    Lihat Pembahasan
                  </Button3D>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== TAHAP 2: LAYAR UJIAN AKTIF (CBT) ====================
  if (stage === "active" && currentQ) {
    const audioLimit = currentQ.promptJson.audioPlayLimit ?? 2;
    const usedPlays = audioPlays[currentQ.id] ?? 0;
    const remainingPlays = Math.max(0, audioLimit - usedPlays);
    const isUrgentTime = remainingSeconds <= 300;

    const handlePlayExamAudio = () => {
      if (remainingPlays <= 0) return;
      setAudioPlays((prev) => ({
        ...prev,
        [currentQ.id]: (prev[currentQ.id] ?? 0) + 1,
      }));
      const speechTarget =
        currentQ.promptJson.passage || currentQ.promptJson.question;
      speakText(speechTarget, {
        lang: lang.speechLang,
        rate: 0.95,
        audioUrl: currentQ.audioUrl,
        onStart: () => setIsPlayingAudio(true),
        onEnd: () => setIsPlayingAudio(false),
      });
    };

    return (
      <div className="min-h-screen bg-[#F8FAFC] pb-28 dark:bg-slate-950">
        <header className="sticky top-0 z-30 border-b-2 border-slate-200/90 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-xl bg-[#3B82F6] px-3 py-1.5 font-mono text-xs font-black text-white">
                Soal {currentIdx + 1}/{questions.length}
              </span>
              <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-600 sm:inline-block dark:bg-slate-800 dark:text-slate-300">
                {currentQ.section}
              </span>
            </div>

            <div
              className={cn(
                "flex items-center gap-2 rounded-xl border-2 px-3.5 py-1.5 font-mono text-base font-black tabular-nums",
                isUrgentTime
                  ? "animate-pulse border-rose-500 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              )}
            >
              <Clock size={18} weight="bold" />
              <span>{formatTimer(remainingSeconds)}</span>
            </div>

            <div className="flex items-center gap-2">
              <Button3D
                variant="white"
                size="sm"
                onClick={() => setMapOpen(true)}
              >
                <GridFour size={18} weight="bold" />
                <span className="hidden sm:inline">
                  Peta ({answeredCount}/{questions.length})
                </span>
              </Button3D>
              <Button3D
                variant="emerald"
                size="sm"
                onClick={() => setConfirmSubmitOpen(true)}
              >
                <PaperPlaneTilt size={16} weight="fill" />
                <span>Selesai</span>
              </Button3D>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-6 px-4 pt-6">
          <div className="space-y-4 rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800">
                Bagian: {currentQ.section}
              </span>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQ.id]: !prev[currentQ.id],
                  }))
                }
                className={cn(
                  "flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 px-3 py-1 text-xs font-bold transition",
                  flagged[currentQ.id]
                    ? "border-amber-500 bg-amber-100 text-amber-800"
                    : "border-slate-200 text-slate-500 dark:border-slate-700"
                )}
              >
                <Flag size={15} weight={flagged[currentQ.id] ? "fill" : "bold"} />
                {flagged[currentQ.id] ? "Ditandai Ragu" : "Tandai Ragu"}
              </button>
            </div>

            {currentQ.promptJson.instruction && (
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                {currentQ.promptJson.instruction}
              </p>
            )}

            {currentQ.section === "LISTENING" && (
              <VoiceVisualizer
                isActive={isPlayingAudio}
                onPlay={handlePlayExamAudio}
                disabled={remainingPlays <= 0}
                remainingPlays={remainingPlays}
                playLabel={
                  remainingPlays > 0
                    ? "Putar Audio Listening"
                    : "Batas Putar Habis (0x)"
                }
              />
            )}

            {currentQ.section !== "LISTENING" && currentQ.promptJson.passage && (
              <div
                className={cn(
                  "rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-5 text-xl font-bold leading-relaxed text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white",
                  lang.fontClass
                )}
              >
                {currentQ.promptJson.passage}
              </div>
            )}

            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {currentQ.promptJson.question}
            </h2>

            <div className="grid gap-3 pt-2">
              {currentQ.optionsJson.map((opt, idx) => {
                const selected = answers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      audioService.playPop();
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: opt.id,
                      }));
                    }}
                    className={cn(
                      "flex min-h-[54px] items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-left transition active:translate-y-1 active:shadow-none",
                      selected
                        ? "border-[#3B82F6] bg-blue-50 text-blue-950 shadow-[0_4px_0_0_#1D4ED8] dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-100"
                        : "border-slate-200/90 bg-white text-slate-800 shadow-[0_4px_0_0_#CBD5E1] hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black",
                        selected
                          ? "bg-[#3B82F6] text-white"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className={cn("text-base font-bold", lang.fontClass)}>
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button3D
              variant="white"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={16} weight="bold" /> Sebelumnya
            </Button3D>

            {currentIdx + 1 < questions.length ? (
              <Button3D
                variant="blue"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
              >
                Soal Berikutnya <ArrowRight size={16} weight="bold" />
              </Button3D>
            ) : (
              <Button3D
                variant="emerald"
                onClick={() => setConfirmSubmitOpen(true)}
              >
                Kumpulkan Jawaban
              </Button3D>
            )}
          </div>
        </div>

        <Dialog open={mapOpen} onOpenChange={setMapOpen}>
          <DialogContent
            title="Peta Navigasi Soal CBT"
            description="Klik nomor soal untuk langsung melompat. Hijau = terjawab, Kuning = ragu-ragu."
          >
            <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-8">
              {questions.map((q, idx) => {
                const isAns = Boolean(answers[q.id]);
                const isFlg = Boolean(flagged[q.id]);
                const isCur = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setMapOpen(false);
                    }}
                    className={cn(
                      "flex h-11 items-center justify-center rounded-xl border-2 font-mono text-sm font-black",
                      isCur && "ring-2 ring-blue-500 ring-offset-2",
                      isFlg
                        ? "border-amber-500 bg-amber-100 text-amber-900"
                        : isAns
                        ? "border-emerald-500 bg-emerald-100 text-emerald-900"
                        : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={confirmSubmitOpen} onOpenChange={setConfirmSubmitOpen}>
          <DialogContent
            title="Kumpulkan Jawaban Ujian?"
            description={`Kamu telah menjawab ${answeredCount} dari ${questions.length} soal. Skor akan langsung dihitung oleh server.`}
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button3D
                variant="white"
                fullWidth
                onClick={() => setConfirmSubmitOpen(false)}
              >
                Periksa Kembali
              </Button3D>
              <Button3D
                variant="emerald"
                fullWidth
                disabled={submitting}
                onClick={handleSubmitExam}
              >
                {submitting ? "Menghitung Skor..." : "Ya, Kumpulkan"}
              </Button3D>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // ==================== TAHAP 3: LAYAR HASIL UJIAN (DENGAN DELTA SKOR) ====================
  if (stage === "result" && resultData) {
    const { attempt, examConfig } = resultData;
    const sectionEntries = Object.entries(attempt.scoresBySection);

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <div
          className={cn(
            "rounded-3xl border-2 p-7 text-center shadow-md",
            attempt.isPassed
              ? "border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40"
              : "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40"
          )}
        >
          <span
            className={cn(
              "inline-block rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider text-white",
              attempt.isPassed ? "bg-[#059669]" : "bg-[#E11D48]"
            )}
          >
            {attempt.isPassed ? "LULUS" : "BELUM LULUS"}
          </span>

          <div className="mt-4 font-mono text-5xl font-black text-slate-900 dark:text-white tabular-nums">
            {attempt.totalScore}
            <span className="text-2xl text-slate-400"> / {examConfig.maxScore}</span>
          </div>

          {/* Delta Skor dari Percobaan Sebelumnya */}
          {attempt.scoreDelta !== null && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-mono text-xs font-extrabold shadow-xs dark:bg-slate-900">
              {attempt.scoreDelta >= 0 ? (
                <>
                  <TrendUp size={15} weight="bold" className="text-emerald-600" />
                  <span className="text-emerald-700">
                    +{attempt.scoreDelta} poin dari percobaan sebelumnya ({attempt.previousScore})
                  </span>
                </>
              ) : (
                <>
                  <TrendDown size={15} weight="bold" className="text-rose-600" />
                  <span className="text-rose-700">
                    {attempt.scoreDelta} poin dari percobaan sebelumnya ({attempt.previousScore})
                  </span>
                </>
              )}
            </div>
          )}

          <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">
            Ambang kelulusan {resultData.level.title}: minimal{" "}
            <strong className="font-mono">{examConfig.passThreshold}</strong> poin.
          </p>

          {/* Rincian Skor per Skill */}
          {sectionEntries.length > 0 && (
            <div className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Rincian Skor per Skill
              </h3>
              {sectionEntries.map(([section, stat]) => {
                const pct =
                  stat.maxScore > 0
                    ? Math.round((stat.score / stat.maxScore) * 100)
                    : 0;
                return (
                  <div key={section} className="space-y-1">
                    <div className="flex justify-between text-xs font-extrabold">
                      <span className="text-slate-800 dark:text-slate-200">
                        {section} ({stat.correct}/{stat.total} benar)
                      </span>
                      <span className="font-mono text-[#3B82F6]">
                        {stat.score} / {stat.maxScore}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#3B82F6] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button3D variant="blue" onClick={() => setStage("pre")}>
              Coba Ujian Lagi
            </Button3D>
            <Link href="/exam">
              <Button3D variant="white">Kembali ke Pusat Ujian</Button3D>
            </Link>
          </div>
        </div>

        {/* Pembahasan Soal */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Pembahasan Soal ({filteredReview.length})
            </h2>
            <Button3D
              variant={onlyWrongFilter ? "rose" : "white"}
              size="sm"
              onClick={() => setOnlyWrongFilter((v) => !v)}
            >
              {onlyWrongFilter
                ? "Menampilkan: Jawaban Salah Saja"
                : "Filter: Khusus Jawaban Salah"}
            </Button3D>
          </div>

          {filteredReview.length === 0 ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center text-sm font-bold text-emerald-800">
              Sempurna! Tidak ada jawaban salah pada ujian ini.
            </div>
          ) : (
            filteredReview.map((item, idx) => {
              const userOpt = item.optionsJson.find(
                (o) => o.id === item.selectedOptionId
              );
              const rightOpt = item.optionsJson.find(
                (o) => o.id === item.correctOptionId
              );
              return (
                <div
                  key={item.id}
                  className={cn(
                    "space-y-2.5 rounded-3xl border-2 bg-white p-5 dark:bg-slate-900",
                    item.isCorrect
                      ? "border-emerald-200 dark:border-emerald-900/60"
                      : "border-rose-200 dark:border-rose-900/60"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-slate-500">
                      #{idx + 1} · {item.section}
                    </span>
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600">
                        <CheckCircle size={16} weight="fill" /> Benar
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-600">
                        <XCircle size={16} weight="fill" /> Salah
                      </span>
                    )}
                  </div>

                  {item.promptJson.passage && (
                    <div
                      className={cn(
                        "rounded-xl bg-slate-50 p-3 text-base font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100",
                        lang.fontClass
                      )}
                    >
                      {item.promptJson.passage}
                    </div>
                  )}

                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.promptJson.question}
                  </p>

                  <div className="space-y-1 text-xs">
                    <div>
                      Jawaban kamu:{" "}
                      <strong
                        className={
                          item.isCorrect ? "text-emerald-600" : "text-rose-600"
                        }
                      >
                        {userOpt?.label ?? "Tidak dijawab"}
                      </strong>
                    </div>
                    {!item.isCorrect && (
                      <div>
                        Jawaban benar:{" "}
                        <strong className="text-emerald-600">
                          {rightOpt?.label}
                        </strong>
                      </div>
                    )}
                  </div>

                  <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <strong>Pembahasan:</strong> {item.explanation}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  return null;
}

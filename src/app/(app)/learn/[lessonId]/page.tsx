"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Fire, X } from "@phosphor-icons/react";
import {
  ExerciseRenderer,
  type ClientExercise,
  type ExerciseUserDraft,
} from "@/modules/core-learning/ExerciseRenderer";
import {
  LessonFeedbackFooter,
  type FeedbackState,
} from "@/modules/core-learning/LessonFeedbackFooter";
import { audioService } from "@/lib/audio-service";
import { triggerErrorHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { addGuestReward } from "@/lib/guest-store";
import { Dialog, DialogContent } from "@/components/ui/Dialog";
import { Button3D } from "@/components/ui/Button3D";
import { Skeleton } from "@/components/ui/Skeleton";

interface LessonSessionPayload {
  isGuest: boolean;
  lesson: {
    id: string;
    slug: string;
    title: string;
    xpReward: number;
    unitTitle: string;
    levelTitle: string;
    languageCode: string;
  };
  exercises: ClientExercise[];
}

export default function LearnLessonPage() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [draft, setDraft] = useState<ExerciseUserDraft>({});
  const [feedback, setFeedback] = useState<FeedbackState>({ status: "neutral" });
  const [checking, setChecking] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  const { data, isLoading } = useQuery<LessonSessionPayload>({
    queryKey: ["lesson-session", params.lessonId],
    queryFn: async () => {
      const res = await fetch(`/api/curriculum/lessons/${params.lessonId}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message ?? "Gagal memuat sesi belajar.");
      }
      return json.data;
    },
    retry: false,
  });

  const exercises = data?.exercises ?? [];
  const currentExercise = exercises[currentIndex];
  const progressPct =
    exercises.length > 0
      ? Math.round(
          ((currentIndex + (feedback.status !== "neutral" ? 1 : 0)) /
            exercises.length) *
            100
        )
      : 0;

  const canCheck = Boolean(
    currentExercise &&
      (draft.selectedOptionId ||
        (draft.textAnswer && draft.textAnswer.trim().length > 0) ||
        (draft.orderedTokens && draft.orderedTokens.length > 0) ||
        (draft.spokenTranscript && draft.spokenTranscript.trim().length > 0) ||
        (draft.tracingStrokeCount && draft.tracingStrokeCount > 0))
  );

  const handleCheck = async () => {
    if (!currentExercise || !canCheck || checking || feedback.status !== "neutral")
      return;
    setChecking(true);
    try {
      const res = await fetch("/api/exercises/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId: currentExercise.id,
          selectedOptionId: draft.selectedOptionId,
          textAnswer: draft.textAnswer,
          orderedTokens: draft.orderedTokens,
          spokenTranscript: draft.spokenTranscript,
          tracingStrokeCount: draft.tracingStrokeCount,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        const result = json.data;
        if (result.isCorrect) {
          audioService.playSuccess();
          triggerSuccessHaptic();
          setCombo((c) => c + 1);
          setCorrectCount((c) => c + 1);
          setFeedback({
            status: "correct",
            explanation: result.explanation,
          });
        } else {
          audioService.playError();
          triggerErrorHaptic();
          setCombo(0);
          setFeedback({
            status: "incorrect",
            correctAnswer: result.correctAnswer,
            explanation: result.explanation,
            extraNote: result.recordedInMistakeClinic
              ? "Soal ini otomatis dimasukkan ke Klinik Kesalahan agar bisa kamu latih lagi."
              : "Buat akun gratis untuk menyimpan soal salah ke Klinik Kesalahan otomatis.",
          });
        }
      }
    } finally {
      setChecking(false);
    }
  };

  const handleNext = async () => {
    if (!data) return;
    const isLast = currentIndex + 1 >= exercises.length;
    if (!isLast) {
      audioService.playWhoosh();
      setCurrentIndex((i) => i + 1);
      setDraft({});
      setFeedback({ status: "neutral" });
      return;
    }

    setCompleting(true);
    try {
      const res = await fetch(
        `/api/curriculum/lessons/${data.lesson.id}/complete`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            correctCount,
            totalCount: exercises.length,
          }),
        }
      );
      const json = await res.json();
      if (res.ok && json.success) {
        const payload = json.data;
        if (payload.isGuest) {
          addGuestReward({
            xp: payload.earnedXp,
            gems: payload.earnedGems ?? 5,
            completedLessonId: data.lesson.id,
          });
        }
        if (typeof window !== "undefined") {
          window.sessionStorage.setItem(
            `lesson-complete-${data.lesson.id}`,
            JSON.stringify(payload)
          );
        }
        queryClient.invalidateQueries({ queryKey: ["me"] });
        queryClient.invalidateQueries({ queryKey: ["curriculum"] });
        router.push(`/learn/${data.lesson.id}/complete`);
      }
    } finally {
      setCompleting(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      if (e.isComposing || e.keyCode === 229) return;
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" && feedback.status === "neutral") return;
      if (feedback.status === "neutral") {
        if (canCheck && !checking) {
          e.preventDefault();
          handleCheck();
        }
      } else if (!completing) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedback.status, canCheck, checking, completing, currentIndex]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
    );
  }

  if (!data || !currentExercise) {
    return (
      <div className="mx-auto max-w-xl space-y-4 px-4 py-16 text-center">
        <p className="text-base font-bold text-slate-600 dark:text-slate-300">
          Soal pelajaran belum tersedia atau tidak ditemukan.
        </p>
        <Button3D onClick={() => router.push("/curriculum")}>
          Kembali ke Kurikulum
        </Button3D>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-40 dark:bg-slate-950">
      {/* Header Fokus Sesi Belajar */}
      <header className="sticky top-0 z-20 border-b-2 border-slate-200/80 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-4 py-3.5">
          <button
            type="button"
            onClick={() => setExitModalOpen(true)}
            aria-label="Keluar dari pelajaran"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X size={20} weight="bold" />
          </button>

          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
              <span className="truncate">{data.lesson.title}</span>
              <span className="font-mono">
                {currentIndex + 1}/{exercises.length}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-[#3B82F6]"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
          </div>

          {combo >= 2 && (
            <div className="flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 font-mono text-xs font-black text-amber-700">
              <Fire size={15} weight="fill" className="text-[#D97706]" />
              <span>{combo}x</span>
            </div>
          )}
        </div>
      </header>

      {/* Konten Soal Tengah (max-w-640px) */}
      <div className="mx-auto max-w-[640px] px-4 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExercise.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.14 }}
          >
            <ExerciseRenderer
              exercise={currentExercise}
              languageCode={data.lesson.languageCode}
              draft={draft}
              onChangeDraft={setDraft}
              disabled={feedback.status !== "neutral"}
              onImeSafeSubmit={handleCheck}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <LessonFeedbackFooter
        feedback={feedback}
        canCheck={canCheck}
        checking={checking || completing}
        onCheck={handleCheck}
        onNext={handleNext}
        nextLabel={
          currentIndex + 1 >= exercises.length
            ? completing
              ? "Menyelesaikan..."
              : "Selesaikan Pelajaran"
            : undefined
        }
      />

      <Dialog open={exitModalOpen} onOpenChange={setExitModalOpen}>
        <DialogContent
          title="Keluar dari Sesi Belajar?"
          description="Progres soal pada sesi yang sedang berjalan belum tersimpan jika kamu keluar sekarang."
        >
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button3D variant="blue" fullWidth onClick={() => setExitModalOpen(false)}>
              Lanjut Belajar
            </Button3D>
            <Button3D
              variant="rose"
              fullWidth
              onClick={() => router.push("/curriculum")}
            >
              Ya, Keluar
            </Button3D>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

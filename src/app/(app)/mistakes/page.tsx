"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, FirstAidKit, UserPlus } from "@phosphor-icons/react";
import {
  ExerciseRenderer,
  type ClientExercise,
  type ExerciseUserDraft,
} from "@/modules/core-learning/ExerciseRenderer";
import {
  LessonFeedbackFooter,
  type FeedbackState,
} from "@/modules/core-learning/LessonFeedbackFooter";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { triggerErrorHaptic, triggerSuccessHaptic } from "@/lib/haptics";

interface MistakeItem {
  id: string;
  exerciseId: string;
  wrongCount: number;
  consecutiveCorrect: number;
  requiredConsecutive: number;
  lessonTitle: string;
  languageCode: string;
  levelTitle: string;
  exercise: ClientExercise;
}

export default function MistakeClinicPage() {
  const { status: authStatus } = useSession();
  const queryClient = useQueryClient();
  const [activeMistake, setActiveMistake] = useState<MistakeItem | null>(null);
  const [draft, setDraft] = useState<ExerciseUserDraft>({});
  const [feedback, setFeedback] = useState<FeedbackState>({ status: "neutral" });
  const [checking, setChecking] = useState(false);

  const { data, isLoading } = useQuery<{
    mistakes: MistakeItem[];
    resolvedCount: number;
  } | null>({
    queryKey: ["mistakes", authStatus],
    enabled: authStatus === "authenticated",
    queryFn: async () => {
      const res = await fetch("/api/exercises/mistakes");
      if (!res.ok) return null;
      const json = await res.json();
      return json.data;
    },
  });

  if (authStatus === "unauthenticated") {
    return (
      <div className="mx-auto max-w-xl space-y-5">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Kurikulum", href: "/curriculum" },
            { label: "Klinik Kesalahan" },
          ]}
        />
        <MascotBubble
          mood="encouraging"
          message="Simpan Soal Sulit ke Klinik Kesalahan Gratis!"
          subMessage="Dengan akun gratis, setiap soal yang salah dijawab di pelajaran otomatis dikumpulkan di sini sampai kamu menjawab benar 2x berturut-turut."
        />
        <div className="flex flex-wrap gap-3">
          <Link href="/register">
            <Button3D variant="blue">
              <UserPlus size={18} weight="bold" /> Daftar Akun Gratis
            </Button3D>
          </Link>
          <Link href="/curriculum">
            <Button3D variant="white">Kembali ke Kurikulum</Button3D>
          </Link>
        </div>
      </div>
    );
  }

  const mistakes = data?.mistakes ?? [];

  const canCheck = Boolean(
    activeMistake &&
      (draft.selectedOptionId ||
        (draft.textAnswer && draft.textAnswer.trim().length > 0) ||
        (draft.orderedTokens && draft.orderedTokens.length > 0) ||
        (draft.spokenTranscript && draft.spokenTranscript.trim().length > 0) ||
        (draft.tracingStrokeCount && draft.tracingStrokeCount > 0))
  );

  const handleSubmitMistake = async () => {
    if (!activeMistake || !canCheck || checking) return;
    setChecking(true);
    try {
      const res = await fetch("/api/exercises/mistakes/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mistakeId: activeMistake.id,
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
          setFeedback({
            status: "correct",
            explanation: result.explanation,
            extraNote: result.resolved
              ? "Tuntas! Kamu menjawab benar 2x berturut-turut. Soal ini resmi dihapus dari Klinik Kesalahan (+15 XP)!"
              : `Bagus! Progres perbaikan ${result.consecutiveCorrect}/2 — jawab benar 1x lagi untuk menuntaskan (+5 XP).`,
          });
        } else {
          audioService.playError();
          triggerErrorHaptic();
          setFeedback({
            status: "incorrect",
            correctAnswer: result.correctAnswer,
            explanation: result.explanation,
            extraNote:
              "Hitungan beruntun kembali ke 0/2. Coba lagi pelan-pelan ya!",
          });
        }
        queryClient.invalidateQueries({ queryKey: ["mistakes"] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setChecking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (activeMistake) {
    return (
      <div className="mx-auto max-w-[640px] space-y-6 pb-36">
        <div className="flex items-center justify-between">
          <div>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">
              Klinik Kesalahan · Progres {activeMistake.consecutiveCorrect}/2 Benar Beruntun
            </span>
            <p className="mt-1 text-xs text-slate-500">
              Dari: {activeMistake.levelTitle} — {activeMistake.lessonTitle}
            </p>
          </div>
          <Button3D
            variant="white"
            size="sm"
            onClick={() => {
              setActiveMistake(null);
              setDraft({});
              setFeedback({ status: "neutral" });
            }}
          >
            Daftar Soal
          </Button3D>
        </div>

        <ExerciseRenderer
          exercise={activeMistake.exercise}
          languageCode={activeMistake.languageCode}
          draft={draft}
          onChangeDraft={setDraft}
          disabled={feedback.status !== "neutral"}
          onImeSafeSubmit={handleSubmitMistake}
        />

        <LessonFeedbackFooter
          feedback={feedback}
          canCheck={canCheck}
          checking={checking}
          onCheck={handleSubmitMistake}
          onNext={() => {
            setActiveMistake(null);
            setDraft({});
            setFeedback({ status: "neutral" });
          }}
          nextLabel="Kembali ke Antrean Klinik"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Klinik Kesalahan" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            <FirstAidKit size={30} weight="fill" className="text-[#E11D48]" />
            <span>Klinik Kesalahan</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Soal yang pernah salah otomatis masuk ke sini. Jawab benar <strong>2 kali berturut-turut</strong> untuk menuntaskannya.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-800">
          Sudah Disembuhkan: {data?.resolvedCount ?? 0} soal
        </div>
      </div>

      {mistakes.length === 0 ? (
        <div className="space-y-4">
          <MascotBubble
            mood="happy"
            message="Antrean Klinik Kesalahanmu bersih! Tidak ada soal yang perlu diperbaiki saat ini."
            subMessage="Jika nanti ada jawaban kurang tepat saat mengerjakan pelajaran, soal tersebut otomatis muncul di halaman ini."
          />
          <Link href="/curriculum">
            <Button3D variant="blue">Lanjut Belajar di Kurikulum</Button3D>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <MascotBubble
            mood="encouraging"
            message={`Ada ${mistakes.length} soal menunggu perbaikan. Yuk ubah kesalahan jadi ingatan jangka panjang!`}
            compact
          />

          <div className="grid gap-3">
            {mistakes.map((m) => (
              <div
                key={m.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-rose-700">
                      Salah {m.wrongCount}x
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                      <CheckCircle size={13} weight="fill" />
                      Progres {m.consecutiveCorrect}/2
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {m.lessonTitle}
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {m.exercise.promptJson.question}
                  </h2>
                </div>

                <Button3D
                  variant="rose"
                  size="sm"
                  onClick={() => {
                    setActiveMistake(m);
                    setDraft({});
                    setFeedback({ status: "neutral" });
                  }}
                >
                  Perbaiki Sekarang
                </Button3D>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

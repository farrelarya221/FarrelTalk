"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Cards,
  Eye,
  EyeSlash,
  Gauge,
  SpeakerHigh,
  UserPlus,
} from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { useLearningPreferences } from "@/lib/preferences-store";
import { extractTopicAndNote } from "@/lib/vocab-meta";
import { VocabMetaBadges } from "@/components/vocab/VocabMetaBadges";
import { triggerHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { Button3D } from "@/components/ui/Button3D";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";

interface DueCard {
  id: string;
  flashcardId: string;
  previews: {
    again: string;
    hard: string;
    good: string;
    easy: string;
  };
  flashcard: {
    id: string;
    languageCode: string;
    levelCode: string;
    front: string;
    reading: string | null;
    pronunciationNote: string | null;
    meaning: string;
    exampleSentence: string | null;
    exampleMeaning: string | null;
    audioUrl: string | null;
    topic?: string | null;
    pos?: string | null;
    metaJson?: unknown;
  };
}

export default function SrsReviewPage() {
  const { status: authStatus } = useSession();
  const queryClient = useQueryClient();
  const prefs = useLearningPreferences();
  const [queue, setQueue] = useState<DueCard[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [hideRomanization, setHideRomanization] = useState(
    prefs.defaultHideRomanization
  );
  const [submitting, setSubmitting] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  useEffect(() => {
    setHideRomanization(prefs.defaultHideRomanization);
  }, [prefs.defaultHideRomanization]);

  const { data, isLoading } = useQuery<{
    languageCode: string;
    totalDeckCount: number;
    dueCount: number;
    cards: DueCard[];
  } | null>({
    queryKey: ["srs-due", authStatus],
    enabled: authStatus === "authenticated",
    queryFn: async () => {
      const res = await fetch("/api/srs/due");
      if (!res.ok) return null;
      const json = await res.json();
      return json.data;
    },
  });

  useEffect(() => {
    if (data?.cards) {
      setQueue(data.cards);
      setFlipped(false);
    }
  }, [data]);

  const currentCard = queue[0] ?? null;
  const lang = getLanguageConfig(
    currentCard?.flashcard.languageCode ?? data?.languageCode ?? "ko"
  );

  const handleRate = async (rating: "again" | "hard" | "good" | "easy") => {
    if (!currentCard || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/srs/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId: currentCard.id, rating }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        if (rating === "again") {
          audioService.playError();
          triggerHaptic(20);
          setQueue((prev) => [...prev.slice(1), prev[0]]);
        } else {
          audioService.playSuccess();
          triggerSuccessHaptic();
          setQueue((prev) => prev.slice(1));
          setReviewedCount((c) => c + 1);
        }
        setFlipped(false);
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentCard || submitting) return;
      if (e.code === "Space") {
        e.preventDefault();
        audioService.playCardFlip();
        setFlipped((v) => !v);
      } else if (flipped) {
        if (e.key === "1") handleRate("again");
        if (e.key === "2") handleRate("hard");
        if (e.key === "3") handleRate("good");
        if (e.key === "4") handleRate("easy");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCard, flipped, submitting]);

  if (authStatus === "unauthenticated") {
    return (
      <div className="mx-auto max-w-xl space-y-5">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Kurikulum", href: "/curriculum" },
            { label: "Ulasan SRS" },
          ]}
        />
        <MascotBubble
          mood="happy"
          message="Aktifkan Jadwal Ulasan Otomatis (SRS SM-2) Gratis!"
          subMessage="Buat akun gratis agar kosakata dari pelajaran yang selesai dijadwalkan ulang secara otomatis sebelum kamu lupa."
        />
        <div className="flex flex-wrap gap-3">
          <Link href="/register">
            <Button3D variant="blue">
              <UserPlus size={18} weight="bold" /> Buat Akun Gratis
            </Button3D>
          </Link>
          <Link href="/flashcards">
            <Button3D variant="white">Jelajahi Dek Flashcard 3D</Button3D>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-xl space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Ulasan SRS" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white">
            <Cards size={28} weight="fill" className="text-[#D97706]" />
            <span>Ulasan SRS Harian</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sisa antrean: <strong className="font-mono">{queue.length}</strong> kartu · Sudah diulas:{" "}
            <strong className="font-mono">{reviewedCount}</strong>
          </p>
        </div>

        {lang.supportsRomanizationToggle && (
          <Button3D
            variant="white"
            size="sm"
            onClick={() => setHideRomanization((v) => !v)}
          >
            {hideRomanization ? <Eye size={16} /> : <EyeSlash size={16} />}
            {hideRomanization ? "Tampilkan Romanisasi" : "Sembunyikan Romanisasi"}
          </Button3D>
        )}
      </div>

      {!currentCard ? (
        <div className="space-y-5">
          <MascotBubble
            mood="happy"
            message="Semua kartu jatuh tempo untuk sesi ini sudah selesai diulas!"
            subMessage="Tambahkan lebih banyak kosakata dari halaman Flashcard 3D atau selesaikan pelajaran baru di Kurikulum."
          />
          <div className="flex flex-wrap gap-3">
            <Link href="/flashcards">
              <Button3D variant="blue">Jelajahi Flashcard 3D</Button3D>
            </Link>
            <Link href="/curriculum">
              <Button3D variant="white">Kembali ke Kurikulum</Button3D>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-7 text-center shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-extrabold text-sky-800">
                <FlagSvg code={lang.code} />
                {currentCard.flashcard.levelCode.replace(/_/g, " ")}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakText(currentCard.flashcard.front, {
                      lang: lang.speechLang,
                      rate: prefs.defaultSpeechRate,
                      audioUrl: currentCard.flashcard.audioUrl,
                    })
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-sky-200 bg-sky-50 text-sky-700"
                  aria-label="Putar suara normal"
                >
                  <SpeakerHigh size={20} weight="fill" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(currentCard.flashcard.front, {
                      lang: lang.speechLang,
                      rate: 0.75,
                      audioUrl: currentCard.flashcard.audioUrl,
                    })
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-600"
                  aria-label="Putar suara lambat"
                >
                  <Gauge size={20} weight="bold" />
                </button>
              </div>
            </div>

            <div
              className={`my-6 text-5xl font-black text-slate-900 dark:text-white ${lang.fontClass}`}
            >
              {currentCard.flashcard.front}
            </div>

            {!hideRomanization && currentCard.flashcard.reading && (
              <div className="font-mono text-sm font-semibold text-slate-500">
                {currentCard.flashcard.reading}
              </div>
            )}

            {!flipped ? (
              <div className="mt-8">
                <Button3D
                  variant="blue"
                  fullWidth
                  size="lg"
                  onClick={() => {
                    audioService.playCardFlip();
                    setFlipped(true);
                  }}
                >
                  Balik Kartu (Spasi)
                </Button3D>
              </div>
            ) : (
              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-left dark:border-slate-800">
                <div className="text-center text-2xl font-black text-[#0284C7]">
                  {currentCard.flashcard.meaning}
                </div>

                <div className="flex justify-center">
                  <VocabMetaBadges
                    languageCode={currentCard.flashcard.languageCode}
                    pos={currentCard.flashcard.pos}
                    metaJson={currentCard.flashcard.metaJson}
                  />
                </div>

                {(() => {
                  const { cleanNote } = extractTopicAndNote(
                    currentCard.flashcard.topic,
                    currentCard.flashcard.pronunciationNote
                  );
                  return cleanNote ? (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs font-bold text-amber-900">
                      🔊 Catatan Pelafalan: {cleanNote}
                    </div>
                  ) : null;
                })()}

                {currentCard.flashcard.exampleSentence && (
                  <div className="rounded-2xl bg-slate-50 p-3.5 text-center dark:bg-slate-800/70">
                    <div
                      className={`text-base font-bold text-slate-900 dark:text-white ${lang.fontClass}`}
                    >
                      {currentCard.flashcard.exampleSentence}
                    </div>
                    {currentCard.flashcard.exampleMeaning && (
                      <div className="mt-1 text-xs text-slate-500">
                        {currentCard.flashcard.exampleMeaning}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4 Tombol Penilaian SM-2 dengan Button3D */}
          {flipped && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <Button3D
                variant="rose"
                disabled={submitting}
                onClick={() => handleRate("again")}
                className="flex-col gap-0.5 py-3"
              >
                <span className="text-xs">Ulangi (1)</span>
                <span className="font-mono text-[10px] opacity-90">
                  {currentCard.previews.again}
                </span>
              </Button3D>

              <Button3D
                variant="amber"
                disabled={submitting}
                onClick={() => handleRate("hard")}
                className="flex-col gap-0.5 py-3"
              >
                <span className="text-xs">Sulit (2)</span>
                <span className="font-mono text-[10px] opacity-90">
                  {currentCard.previews.hard}
                </span>
              </Button3D>

              <Button3D
                variant="blue"
                disabled={submitting}
                onClick={() => handleRate("good")}
                className="flex-col gap-0.5 py-3"
              >
                <span className="text-xs">Bagus (3)</span>
                <span className="font-mono text-[10px] opacity-90">
                  {currentCard.previews.good}
                </span>
              </Button3D>

              <Button3D
                variant="emerald"
                disabled={submitting}
                onClick={() => handleRate("easy")}
                className="flex-col gap-0.5 py-3"
              >
                <span className="text-xs">Mudah (4)</span>
                <span className="font-mono text-[10px] opacity-90">
                  {currentCard.previews.easy}
                </span>
              </Button3D>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

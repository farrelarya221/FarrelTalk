"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Cards,
  CheckCircle,
  Diamond,
  Fire,
  Lightning,
  UserPlus,
} from "@phosphor-icons/react";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { Button3D } from "@/components/ui/Button3D";
import { audioService } from "@/lib/audio-service";
import { triggerRewardHaptic } from "@/lib/haptics";

interface CompleteSummary {
  isGuest?: boolean;
  lessonId: string;
  lessonTitle: string;
  earnedXp: number;
  earnedGems?: number;
  accuracy: number;
  streakCount: number;
  xpTotal: number;
  enrolledFlashcards: number;
  nextLesson?: { id: string; slug: string; title: string } | null;
}

export default function LessonCompletePage() {
  const params = useParams<{ lessonId: string }>();
  const [summary, setSummary] = useState<CompleteSummary | null>(null);

  useEffect(() => {
    audioService.playFanfare();
    triggerRewardHaptic();
    const raw = window.sessionStorage.getItem(
      `lesson-complete-${params.lessonId}`
    );
    if (raw) {
      try {
        setSummary(JSON.parse(raw));
      } catch {
        // ignore
      }
    }
  }, [params.lessonId]);

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12">
      <div className="w-full space-y-6 rounded-3xl border-2 border-emerald-200/90 bg-white p-6 text-center shadow-[0_6px_0_0_#A7F3D0] dark:border-emerald-800/70 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#059669]">
          <CheckCircle size={40} weight="fill" />
        </div>

        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            Pelajaran Selesai! 🎉
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {summary?.lessonTitle ?? "Kamu berhasil menyelesaikan sesi latihan ini."}
          </p>
        </div>

        <MascotBubble
          mood="happy"
          message="Luar biasa! Konsistensi sedikit demi sedikit adalah kunci lolos sertifikasi."
          subMessage={
            summary?.isGuest
              ? "Progresmu tersimpan sementara di browser. Daftar akun gratis agar XP & Gems tidak hilang!"
              : summary?.enrolledFlashcards
              ? `${summary.enrolledFlashcards} kosakata baru otomatis ditambahkan ke dek SRS harianmu.`
              : "Lanjutkan ke pelajaran berikutnya atau ulas kosakata di SRS Review!"
          }
          className="text-left"
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border-2 border-blue-200/80 bg-blue-50 p-3 dark:border-blue-900 dark:bg-blue-950/40">
            <Lightning size={20} weight="fill" className="mx-auto text-[#3B82F6]" />
            <div className="mt-1 font-mono text-lg font-black text-blue-700 dark:text-blue-300">
              +{summary?.earnedXp ?? 25} XP
            </div>
            <div className="text-[10px] font-extrabold text-slate-500">XP Diraih</div>
          </div>

          <div className="rounded-2xl border-2 border-sky-200/80 bg-sky-50 p-3 dark:border-sky-900 dark:bg-sky-950/40">
            <Diamond size={20} weight="fill" className="mx-auto text-[#0284C7]" />
            <div className="mt-1 font-mono text-lg font-black text-sky-700 dark:text-sky-300">
              +{summary?.earnedGems ?? 10}
            </div>
            <div className="text-[10px] font-extrabold text-slate-500">Bonus Gems</div>
          </div>

          <div className="rounded-2xl border-2 border-emerald-200/80 bg-emerald-50 p-3 dark:border-emerald-900 dark:bg-emerald-950/40">
            <CheckCircle size={20} weight="fill" className="mx-auto text-[#059669]" />
            <div className="mt-1 font-mono text-lg font-black text-emerald-700 dark:text-emerald-300">
              {summary?.accuracy ?? 100}%
            </div>
            <div className="text-[10px] font-extrabold text-slate-500">Akurasi</div>
          </div>

          <div className="rounded-2xl border-2 border-amber-200/80 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950/40">
            <Fire size={20} weight="fill" className="mx-auto text-[#D97706]" />
            <div className="mt-1 font-mono text-lg font-black text-amber-700 dark:text-amber-300">
              {summary?.streakCount ?? 1} Hari
            </div>
            <div className="text-[10px] font-extrabold text-slate-500">Streak</div>
          </div>
        </div>

        {/* Ajakan Simpan XP & Gems untuk Guest (Spesifikasi 3.2) */}
        {summary?.isGuest && (
          <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/90 p-4 text-left">
            <div className="text-sm font-black text-blue-950">
              Simpan +{summary.earnedXp} XP &amp; +{summary.earnedGems ?? 10} Gems Kamu!
            </div>
            <p className="mt-0.5 text-xs text-blue-800">
              Buat akun gratis dalam 20 detik agar XP, Gems, dan jadwal ulasan SRS tersimpan permanen.
            </p>
            <Link href="/register" className="mt-3 block">
              <Button3D variant="blue" fullWidth size="md">
                <UserPlus size={18} weight="bold" /> Buat Akun Gratis &amp; Simpan XP
              </Button3D>
            </Link>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          {summary?.nextLesson && (
            <Link href={`/learn/${summary.nextLesson.id}`}>
              <Button3D variant="emerald" fullWidth size="lg">
                Pelajaran Berikutnya: {summary.nextLesson.title}{" "}
                <ArrowRight size={18} weight="bold" />
              </Button3D>
            </Link>
          )}
          <Link href="/curriculum">
            <Button3D
              variant={summary?.nextLesson ? "white" : "blue"}
              fullWidth
              size="md"
            >
              Kembali ke Peta Kurikulum
            </Button3D>
          </Link>
          {!summary?.isGuest && (
            <Link href="/review">
              <Button3D variant="white" fullWidth size="sm">
                <Cards size={16} weight="bold" /> Ulas Kosakata di SRS Review
              </Button3D>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

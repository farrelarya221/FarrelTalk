"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  Clock,
  Compass,
  GraduationCap,
  RocketLaunch,
  Sparkle,
  Steps,
} from "@phosphor-icons/react";
import {
  getLanguageConfig,
  LANGUAGE_LIST,
  type SupportedLanguageCode,
} from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { updateGuestState } from "@/lib/guest-store";
import { audioService } from "@/lib/audio-service";

const GOALS = [
  {
    id: "work" as const,
    title: "Kerja di Luar Negeri (PMI / G to G)",
    desc: "Fokus lulus EPS-TOPIK CBT Korea, Tokutei Ginou / JLPT N4 Jepang, atau Ausbildung Jerman.",
    icon: Briefcase,
  },
  {
    id: "study" as const,
    title: "Beasiswa & Studi Internasional",
    desc: "Persiapan TOPIK I-II, TOEFL iBT, HSK 1-6, DELF-DALF, atau Goethe-Zertifikat.",
    icon: GraduationCap,
  },
  {
    id: "general" as const,
    title: "Belajar Umum dari Nol",
    desc: "Bisa baca aksara asli, percakapan harian, dan memahami budaya populer.",
    icon: Sparkle,
  },
];

const INITIAL_LEVELS = [
  {
    id: "zero" as const,
    title: "Mulai dari Nol (Pemula Murni)",
    desc: "Belum kenal huruf/aksara sama sekali — mulai dari Studio Aksara & Unit 1.",
    icon: RocketLaunch,
  },
  {
    id: "familiar" as const,
    title: "Sudah Pernah Belajar Dasar",
    desc: "Sudah bisa membaca dasar, ingin langsung latihan kurikulum & simulasi ujian.",
    icon: Steps,
  },
];

const DAILY_MINUTES = [
  { mins: 5, label: "Pemanasan", desc: "5 menit / hari" },
  { mins: 10, label: "Santai", desc: "10 menit / hari" },
  { mins: 15, label: "Rutin (Disarankan)", desc: "15 menit / hari" },
  { mins: 30, label: "Intensif Ujian", desc: "30 menit / hari" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { status } = useSession();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [lang, setLang] = useState<SupportedLanguageCode>("ko");
  const [goal, setGoal] = useState<"work" | "study" | "general">("work");
  const [initialLevel, setInitialLevel] = useState<"zero" | "familiar">("zero");
  const [dailyGoalMins, setDailyGoalMins] = useState<number>(15);
  const [saving, setSaving] = useState(false);

  const handleFinish = async () => {
    setSaving(true);
    audioService.playLevelUp();

    updateGuestState({
      activeLangCode: lang,
      learningGoal: goal,
      initialLevel,
      dailyGoalMins,
    });

    try {
      if (status === "authenticated") {
        await fetch("/api/user/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            activeLangCode: lang,
            learningGoal: goal,
            initialLevel,
            dailyGoalMins,
          }),
        });
      }

      const cfg = getLanguageConfig(lang);
      if (initialLevel === "zero") {
        router.push(`/learn/${cfg.firstLessonSlug}`);
      } else {
        router.push(`/curriculum/${lang}`);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Progress bar 4 langkah */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
            <span>Langkah {step} dari 4</span>
            <span>100% Gratis untuk Semua Level</span>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-3 flex-1 rounded-full transition-colors ${
                  step >= s ? "bg-[#3B82F6]" : "bg-slate-200 dark:bg-slate-800"
                }`}
              />
            ))}
          </div>
        </div>

        <MascotBubble
          mood={step === 4 ? "happy" : "idle"}
          message={
            step === 1
              ? "Pilih bahasa pertamamu! Semua 6 bahasa beserta level ujian tertingginya terbuka 100% gratis."
              : step === 2
              ? "Apa tujuan utamamu agar rekomendasi latihanmu tepat sasaran?"
              : step === 3
              ? "Sejauh mana pengalamanmu di bahasa ini sekarang?"
              : "Tentukan target menit belajar harianmu agar streak-mu tetap menyala!"
          }
        />

        {/* LANGKAH 1: Pilih Bahasa Pertama */}
        {step === 1 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              1. Pilih Bahasa Pertama
            </h1>
            <div className="grid gap-3 sm:grid-cols-2">
              {LANGUAGE_LIST.map((item) => {
                const selected = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      setLang(item.code);
                    }}
                    className={`relative flex flex-col items-start rounded-2xl border-2 p-4 text-left transition ${
                      selected
                        ? "border-[#3B82F6] bg-blue-50/80 shadow-[0_4px_0_0_#1D4ED8] dark:bg-blue-950/40"
                        : "border-slate-200/90 bg-white hover:border-slate-300 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <FlagSvg code={item.code} className="h-6 w-8" />
                        <div>
                          <div className="font-extrabold text-slate-900 dark:text-white">
                            {item.name}
                          </div>
                          <div className="text-[11px] font-bold text-slate-500">
                            {item.certName}
                          </div>
                        </div>
                      </div>
                      {selected && (
                        <CheckCircle
                          size={22}
                          weight="fill"
                          className="text-[#3B82F6]"
                        />
                      )}
                    </div>
                    <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                      {item.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
            <Button3D variant="blue" fullWidth size="lg" onClick={() => setStep(2)}>
              Lanjut ke Tujuan <ArrowRight size={18} weight="bold" />
            </Button3D>
          </div>
        )}

        {/* LANGKAH 2: Pilih Tujuan */}
        {step === 2 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              2. Pilih Tujuan Belajarmu
            </h1>
            <div className="space-y-3">
              {GOALS.map((g) => {
                const Icon = g.icon;
                const selected = goal === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      setGoal(g.id);
                    }}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                      selected
                        ? "border-[#3B82F6] bg-blue-50/80 shadow-[0_4px_0_0_#1D4ED8] dark:bg-blue-950/40"
                        : "border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                      <Icon size={24} weight="bold" />
                    </div>
                    <div className="flex-1">
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        {g.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {g.desc}
                      </p>
                    </div>
                    {selected && (
                      <CheckCircle size={24} weight="fill" className="text-[#3B82F6]" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-3">
              <Button3D variant="white" size="lg" onClick={() => setStep(1)}>
                Kembali
              </Button3D>
              <Button3D variant="blue" fullWidth size="lg" onClick={() => setStep(3)}>
                Lanjut ke Level Awal <ArrowRight size={18} weight="bold" />
              </Button3D>
            </div>
          </div>
        )}

        {/* LANGKAH 3: Pilih Level Awal */}
        {step === 3 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              3. Pilih Level Awal
            </h1>
            <div className="space-y-3">
              {INITIAL_LEVELS.map((lvl) => {
                const Icon = lvl.icon;
                const selected = initialLevel === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      setInitialLevel(lvl.id);
                    }}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                      selected
                        ? "border-[#3B82F6] bg-blue-50/80 shadow-[0_4px_0_0_#1D4ED8] dark:bg-blue-950/40"
                        : "border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300">
                      <Icon size={24} weight="bold" />
                    </div>
                    <div className="flex-1">
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        {lvl.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {lvl.desc}
                      </p>
                    </div>
                    {selected && (
                      <CheckCircle size={24} weight="fill" className="text-[#3B82F6]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Opsi Tes Penempatan Adaptif (3 menit) */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/70 p-4 dark:border-sky-800 dark:bg-sky-950/30 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <Compass size={20} weight="fill" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    Sudah punya dasar? Ikuti Tes Penempatan (3 menit)
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Tes adaptif singkat untuk langsung merekomendasikan level yang paling pas untukmu.
                  </p>
                </div>
              </div>
              <Link
                href={`/placement/${lang}`}
                prefetch={true}
                onClick={() => {
                  audioService.playPop();
                  updateGuestState({ activeLangCode: lang, learningGoal: goal });
                }}
                className="shrink-0"
              >
                <Button3D variant="white" size="sm">
                  Mulai Tes <ArrowRight size={14} weight="bold" />
                </Button3D>
              </Link>
            </div>

            <div className="flex gap-3">
              <Button3D variant="white" size="lg" onClick={() => setStep(2)}>
                Kembali
              </Button3D>
              <Button3D variant="blue" fullWidth size="lg" onClick={() => setStep(4)}>
                Lanjut ke Target Harian <ArrowRight size={18} weight="bold" />
              </Button3D>
            </div>
          </div>
        )}

        {/* LANGKAH 4: Target Harian (5, 10, 15, 30 menit) */}
        {step === 4 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              4. Target Harian
            </h1>
            <div className="grid gap-3 sm:grid-cols-2">
              {DAILY_MINUTES.map((item) => {
                const selected = dailyGoalMins === item.mins;
                return (
                  <button
                    key={item.mins}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      setDailyGoalMins(item.mins);
                    }}
                    className={`flex items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                      selected
                        ? "border-[#059669] bg-emerald-50/80 shadow-[0_4px_0_0_#047857] dark:bg-emerald-950/40"
                        : "border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    }`}
                  >
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        {item.label}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 font-mono text-xs font-bold text-slate-500">
                        <Clock size={14} /> {item.desc}
                      </div>
                    </div>
                    {selected && (
                      <CheckCircle size={22} weight="fill" className="text-[#059669]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <Button3D variant="white" size="lg" onClick={() => setStep(3)}>
                Kembali
              </Button3D>
              <Button3D
                variant="emerald"
                fullWidth
                size="lg"
                disabled={saving}
                onClick={handleFinish}
              >
                {saving ? "Menyiapkan..." : "Mulai Pelajaran Pertama!"}
              </Button3D>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle,
  Eye,
  EyeSlash,
  Gauge,
  GearSix,
  Moon,
  Plus,
  SpeakerHigh,
  SpeakerSlash,
  Sun,
  Target,
  UserPlus,
} from "@phosphor-icons/react";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Button3D } from "@/components/ui/Button3D";
import { StudyReminderToggle } from "@/components/pwa/StudyReminderToggle";
import { CustomVocabModal } from "@/components/vocab/CustomVocabModal";
import { useTheme } from "@/components/providers/AppProviders";
import { audioService, useAudioMode } from "@/lib/audio-service";
import { speakText } from "@/lib/speech";
import {
  updateLearningPreferences,
  useLearningPreferences,
} from "@/lib/preferences-store";
import { updateGuestState, useGuestState } from "@/lib/guest-store";
import type { MePayload } from "@/components/layout/AppShell";
import { cn } from "@/lib/cn";

const GOAL_OPTIONS = [
  { mins: 5, label: "Santai", desc: "5 menit / hari" },
  { mins: 10, label: "Reguler", desc: "10 menit / hari" },
  { mins: 15, label: "Konsisten", desc: "15 menit / hari" },
  { mins: 30, label: "Intensif Ujian", desc: "30 menit / hari" },
];

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const { theme, toggleTheme } = useTheme();
  const { isMuted, toggleMute } = useAudioMode();
  const prefs = useLearningPreferences();
  const guest = useGuestState();

  const [dailyGoal, setDailyGoal] = useState<number>(15);
  const [savingGoal, setSavingGoal] = useState(false);
  const [goalSavedMsg, setGoalSavedMsg] = useState<string | null>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  const { data: me } = useQuery<MePayload | null>({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await fetch("/api/user/me");
      if (!res.ok) return null;
      const json = await res.json();
      return json.success ? json.data : null;
    },
  });

  const isGuest = me ? me.isGuest : true;
  const activeLangCode = isGuest
    ? guest.activeLangCode
    : me?.user?.activeLangCode ?? "ko";

  useEffect(() => {
    if (!isGuest && me?.user?.dailyGoalMins) {
      setDailyGoal(me.user.dailyGoalMins);
    } else if (isGuest) {
      setDailyGoal(guest.dailyGoalMins ?? 15);
    }
  }, [isGuest, me?.user?.dailyGoalMins, guest.dailyGoalMins]);

  const handleSelectDailyGoal = async (mins: number) => {
    audioService.playPop();
    setDailyGoal(mins);
    setGoalSavedMsg(null);
    updateGuestState({ dailyGoalMins: mins });

    if (isGuest) {
      setGoalSavedMsg(`Target harian ${mins} menit tersimpan di perangkat ini.`);
      return;
    }

    setSavingGoal(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dailyGoalMins: mins }),
      });
      if (res.ok) {
        audioService.playSuccess();
        setGoalSavedMsg(`Target harian diperbarui menjadi ${mins} menit/hari.`);
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setSavingGoal(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Pengaturan" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            <GearSix size={30} weight="fill" className="text-[#2563EB]" />
            <span>Pengaturan Belajar</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Atur target belajar harian, tampilan romanisasi/furigana default, kecepatan audio TTS, tema gelap, dan pengingat harian.
          </p>
        </div>

        <Button3D
          variant="blue"
          size="sm"
          onClick={() => {
            audioService.playPop();
            setCustomModalOpen(true);
          }}
        >
          <Plus size={16} weight="bold" /> Tambah Kosakata Pribadi
        </Button3D>
      </div>

      {isGuest && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950/40">
          <span className="text-xs font-extrabold text-blue-900 dark:text-blue-200">
            Mode Tamu aktif: preferensi tampilan, audio, dan tema langsung tersimpan di browser ini. Daftar gratis untuk menyinkronkan target akun &amp; kosakata pribadi.
          </span>
          <Link href="/register" prefetch={true}>
            <Button3D variant="blue" size="xs">
              <UserPlus size={14} weight="bold" /> Daftar Gratis
            </Button3D>
          </Link>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {/* 1. Target Belajar Harian */}
        <section className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Target size={20} weight="fill" />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Target Belajar Harian
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Menentukan target XP harian dan ritme konsistensi streak.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {GOAL_OPTIONS.map((opt) => {
              const selected = dailyGoal === opt.mins;
              return (
                <button
                  key={opt.mins}
                  type="button"
                  disabled={savingGoal}
                  onClick={() => handleSelectDailyGoal(opt.mins)}
                  className={cn(
                    "rounded-2xl border-2 p-3 text-left transition",
                    selected
                      ? "border-[#2563EB] bg-blue-50 text-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black">{opt.label}</span>
                    {selected && (
                      <CheckCircle size={15} weight="fill" className="text-[#2563EB]" />
                    )}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-bold opacity-80">
                    {opt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {goalSavedMsg && (
            <p className="mt-3 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              ✓ {goalSavedMsg}
            </p>
          )}
        </section>

        {/* 2. Tampilan Romanisasi & Furigana Default */}
        <section className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              {prefs.defaultHideRomanization ? (
                <EyeSlash size={20} weight="fill" />
              ) : (
                <Eye size={20} weight="fill" />
              )}
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Tampilan Romanisasi &amp; Furigana
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pengaturan default untuk Flashcard 3D dan Ulasan SRS (Korea, Jepang, Mandarin).
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div>
              <div className="text-xs font-black text-slate-900 dark:text-white">
                {prefs.defaultHideRomanization
                  ? "Mode Tantangan (Romanisasi Disembunyikan)"
                  : "Mode Panduan (Romanisasi Ditampilkan)"}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                Sembunyikan romanisasi agar kamu terbiasa membaca Hangul, Kana/Kanji, dan Hanzi langsung.
              </div>
            </div>
            <Button3D
              variant={prefs.defaultHideRomanization ? "blue" : "white"}
              size="xs"
              onClick={() => {
                audioService.playPop();
                updateLearningPreferences({
                  defaultHideRomanization: !prefs.defaultHideRomanization,
                });
              }}
            >
              {prefs.defaultHideRomanization ? "Aktif" : "Nonaktif"}
            </Button3D>
          </div>
        </section>

        {/* 3. Audio, Efek Suara (SFX) & Kecepatan TTS */}
        <section className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
              {isMuted ? (
                <SpeakerSlash size={20} weight="fill" />
              ) : (
                <SpeakerHigh size={20} weight="fill" />
              )}
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Audio &amp; Kecepatan Pelafalan
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kontrol suara SFX interaktif dan kecepatan baca TTS default.
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div>
                <div className="text-xs font-black text-slate-900 dark:text-white">
                  Efek Suara &amp; Audio Global
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isMuted ? "Saat ini dibisukan (Muted)" : "Aktif (Suara & SFX menyala)"}
                </div>
              </div>
              <Button3D
                variant={isMuted ? "white" : "emerald"}
                size="xs"
                onClick={toggleMute}
              >
                {isMuted ? "Nyalakan" : "Aktif"}
              </Button3D>
            </div>

            <div className="rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-white">
                  <Gauge size={15} weight="bold" className="text-sky-600" />
                  Kecepatan Pelafalan Default
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakText("안녕하세요, 반갑습니다!", {
                      lang: "ko-KR",
                      rate: prefs.defaultSpeechRate,
                    })
                  }
                  className="text-[11px] font-extrabold text-[#2563EB] hover:underline"
                >
                  Uji Suara 🔊
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {([1.0, 0.75] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      updateLearningPreferences({ defaultSpeechRate: rate });
                    }}
                    className={cn(
                      "rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition",
                      prefs.defaultSpeechRate === rate
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    )}
                  >
                    {rate === 1.0 ? "1.0x Normal" : "0.75x Mode Pelan"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Tema Tampilan (Terang / Gelap) */}
        <section className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              {theme === "dark" ? (
                <Moon size={20} weight="fill" />
              ) : (
                <Sun size={20} weight="fill" />
              )}
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Tema Tampilan
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pilih tampilan terang bersih atau mode gelap untuk belajar malam.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (theme !== "light") {
                  audioService.playPop();
                  toggleTheme();
                }
              }}
              className={cn(
                "flex items-center justify-center gap-2 rounded-2xl border-2 p-3 text-xs font-black transition",
                theme === "light"
                  ? "border-[#2563EB] bg-blue-50 text-blue-900"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              <Sun size={18} weight="fill" className="text-amber-500" />
              Mode Terang
            </button>
            <button
              type="button"
              onClick={() => {
                if (theme !== "dark") {
                  audioService.playPop();
                  toggleTheme();
                }
              }}
              className={cn(
                "flex items-center justify-center gap-2 rounded-2xl border-2 p-3 text-xs font-black transition",
                theme === "dark"
                  ? "border-[#2563EB] bg-blue-950/60 text-blue-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              <Moon size={18} weight="fill" className="text-indigo-400" />
              Mode Gelap
            </button>
          </div>
        </section>
      </div>

      {/* 5. Pengingat Belajar Harian (Web Push) */}
      <StudyReminderToggle />

      <CustomVocabModal
        open={customModalOpen}
        onOpenChange={setCustomModalOpen}
        defaultLangCode={activeLangCode}
        isGuest={isGuest}
      />
    </div>
  );
}

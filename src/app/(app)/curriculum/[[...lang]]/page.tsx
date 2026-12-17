"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Cards,
  ChartBar,
  CheckCircle,
  Clock,
  Compass,
  Exam,
  FirstAidKit,
  Gift,
  PenNib,
  Play,
  Sparkle,
  Target,
} from "@phosphor-icons/react";
import {
  getLanguageConfig,
  LANGUAGE_LIST,
  type SupportedLanguageCode,
} from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { Skeleton } from "@/components/ui/Skeleton";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { StudyReminderToggle } from "@/components/pwa/StudyReminderToggle";
import { updateGuestState, useGuestState } from "@/lib/guest-store";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

interface LessonItem {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  order: number;
  xpReward: number;
  estimatedMinutes: number;
  exerciseCount: number;
  bestScore: number | null;
  status: "COMPLETED" | "ACTIVE" | "AVAILABLE";
}

interface UnitItem {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: LessonItem[];
}

interface LevelItem {
  id: string;
  code: string;
  title: string;
  description: string;
  order: number;
  examQuestionCount: number;
  totalLessons: number;
  completedLessons: number;
  units: UnitItem[];
}

interface CurriculumPayload {
  isGuest: boolean;
  language: { code: string; name: string; certName: string; accentColor: string } | null;
  levels: LevelItem[];
  widgets: {
    dueSrsCount: number;
    unresolvedMistakesCount: number;
    dailyGoalMins: number;
    xpTotal: number;
    gems: number;
    streakCount: number;
  };
}

export default function CurriculumPage() {
  const params = useParams<{ lang?: string[] }>();
  const { status: authStatus } = useSession();
  const queryClient = useQueryClient();
  const guest = useGuestState();
  const langParam = params?.lang?.[0];

  const [selectedLevelCode, setSelectedLevelCode] = useState<string | null>(null);
  const [queryLang, setQueryLang] = useState<string | null>(null);

  // Dukung ?lang=...&level=... dari hasil Tes Penempatan Adaptif & Analitik
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const qLang = sp.get("lang");
    const qLevel = sp.get("level");
    if (qLang && !langParam) setQueryLang(qLang);
    if (qLevel) setSelectedLevelCode(qLevel);
  }, [langParam]);

  const effectiveLang =
    langParam ??
    queryLang ??
    (authStatus === "unauthenticated" ? guest.activeLangCode : undefined);

  const { data, isLoading } = useQuery<CurriculumPayload>({
    queryKey: ["curriculum", effectiveLang ?? "active"],
    queryFn: async () => {
      const url = effectiveLang
        ? `/api/curriculum?lang=${encodeURIComponent(effectiveLang)}`
        : "/api/curriculum";
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message ?? "Gagal memuat kurikulum.");
      }
      return json.data;
    },
  });

  const activeLangCode = data?.language?.code ?? effectiveLang ?? "ko";
  const langConfig = getLanguageConfig(activeLangCode);

  const levels = data?.levels ?? [];
  const activeLevel =
    levels.find((l) => l.code === selectedLevelCode) ?? levels[0] ?? null;

  const { data: readinessData } = useQuery<{
    readinessScore: number;
    statusLabel: string;
  }>({
    queryKey: ["analytics-readiness-mini", activeLangCode, activeLevel?.code ?? ""],
    enabled: Boolean(activeLevel?.code),
    queryFn: async () => {
      const qs = new URLSearchParams({
        lang: activeLangCode,
        levelCode: activeLevel?.code ?? "",
      });
      const res = await fetch(`/api/analytics/readiness?${qs.toString()}`);
      const json = await res.json();
      return json.data;
    },
  });

  // Gabungkan progres Guest lokal bila belum login
  const guestCompletedSet = new Set(guest.completedLessonIds);
  const completedInActiveLevel = activeLevel
    ? activeLevel.units
        .flatMap((u) => u.lessons)
        .filter(
          (l) => l.status === "COMPLETED" || guestCompletedSet.has(l.id)
        ).length
    : 0;

  const progressPct =
    activeLevel && activeLevel.totalLessons > 0
      ? Math.round((completedInActiveLevel / activeLevel.totalLessons) * 100)
      : 0;

  const handleSyncSelectedLang = (code: SupportedLanguageCode) => {
    audioService.playPop();
    setSelectedLevelCode(null);
    updateGuestState({ activeLangCode: code });
    if (authStatus === "authenticated") {
      fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeLangCode: code }),
      })
        .then(() => queryClient.invalidateQueries({ queryKey: ["me"] }))
        .catch(() => {});
    }
  };

  if (isLoading && !data) {
    return (
      <div className="space-y-4">
        <PageBackHeader
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Kurikulum", href: "/curriculum" },
            { label: langConfig.name },
          ]}
        />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-52 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tombol Kembali ke Dashboard + Breadcrumb */}
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: langConfig.name },
        ]}
      />

      {/* Course Switcher Pills dengan Bendera SVG (memakai Link prefetch agar instan) */}
      <div className="flex flex-wrap items-center gap-2">
        {LANGUAGE_LIST.map((item) => {
          const isCurrent = item.code === langConfig.code;
          return (
            <Link
              key={item.code}
              href={`/curriculum/${item.code}`}
              prefetch={true}
              onClick={() => handleSyncSelectedLang(item.code)}
              className={cn(
                "flex min-h-[38px] items-center gap-2 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition",
                isCurrent
                  ? item.softBadgeClass
                  : "border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              )}
            >
              <FlagSvg code={item.code} />
              <span>{item.name.replace("Bahasa ", "")}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_296px]">
        {/* Kolom Kiri: Header Level + Selector Level + Daftar Unit */}
        <div className="space-y-5">
          {/* Header Bahasa & Bar Penyelesaian Level */}
          <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <FlagSvg code={langConfig.code} className="h-5 w-7" />
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold",
                      langConfig.softBadgeClass
                    )}
                  >
                    {langConfig.certName}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                    <Sparkle size={12} weight="fill" /> Semua Level 100% Gratis
                  </span>
                </div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {activeLevel?.title ?? langConfig.name}
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {activeLevel?.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/placement/${langConfig.code}`} prefetch={true}>
                  <Button3D variant="white" size="sm">
                    <Compass size={15} weight="bold" className="text-[#2563EB]" />
                    Tes Penempatan Level
                  </Button3D>
                </Link>
                <Link href={langConfig.scriptRoute} prefetch={true}>
                  <Button3D variant="cyan" size="sm">
                    <PenNib size={15} weight="bold" />
                    {langConfig.scriptTitle}
                  </Button3D>
                </Link>
              </div>
            </div>

            {activeLevel && (
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs font-extrabold text-slate-600 dark:text-slate-300">
                  <span>Penyelesaian Level</span>
                  <span className="font-mono text-[#3B82F6]">
                    {completedInActiveLevel}/{activeLevel.totalLessons} Pelajaran ({progressPct}%)
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-[#3B82F6] transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Pemilih Level (Semua terbuka tanpa gembok langganan!) */}
          <div className="flex flex-wrap gap-2">
            {levels.map((lvl) => {
              const selected = activeLevel?.id === lvl.id;
              return (
                <Button3D
                  key={lvl.id}
                  variant={selected ? "blue" : "white"}
                  size="sm"
                  onClick={() => setSelectedLevelCode(lvl.code)}
                >
                  {lvl.code.replace(/_/g, " ")}
                </Button3D>
              );
            })}
          </div>

          {/* Daftar Unit Vertikal sesuai Spesifikasi 3.4 */}
          {activeLevel && activeLevel.units.length > 0 ? (
            <div className="space-y-4">
              {activeLevel.units.map((unit) => (
                <div
                  key={unit.id}
                  className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <h2 className="text-base font-black text-slate-900 dark:text-white">
                      {unit.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {unit.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {unit.lessons.map((lesson) => {
                      const isCompleted =
                        lesson.status === "COMPLETED" ||
                        guestCompletedSet.has(lesson.id);
                      const isActive =
                        !isCompleted && lesson.status === "ACTIVE";

                      return (
                        <div
                          key={lesson.id}
                          className={cn(
                            "flex flex-col justify-between gap-3 rounded-2xl border-2 p-3.5 transition sm:flex-row sm:items-center",
                            isCompleted
                              ? "border-emerald-200/90 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                              : isActive
                              ? "border-blue-300 bg-blue-50/70 ring-4 ring-blue-500/10 dark:border-blue-700 dark:bg-blue-950/30"
                              : "border-slate-200/90 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs",
                                isCompleted
                                  ? "bg-[#059669]"
                                  : isActive
                                  ? "animate-pulse bg-[#3B82F6]"
                                  : "bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                              )}
                            >
                              {isCompleted ? (
                                <CheckCircle size={22} weight="fill" />
                              ) : (
                                <Play size={18} weight="fill" />
                              )}
                            </div>

                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                                  {lesson.title}
                                </h3>
                                {isActive && (
                                  <span className="rounded-full bg-[#3B82F6] px-2 py-0.5 text-[10px] font-black uppercase text-white">
                                    Aktif
                                  </span>
                                )}
                                {isCompleted && (
                                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                                    Selesai {lesson.bestScore ? `· ${lesson.bestScore}%` : ""}
                                  </span>
                                )}
                              </div>
                              {lesson.description && (
                                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                                  {lesson.description}
                                </p>
                              )}
                              <div className="mt-1 flex items-center gap-3 font-mono text-[11px] font-bold text-slate-500">
                                <span>+{lesson.xpReward} XP</span>
                                <span className="flex items-center gap-1">
                                  <Clock size={12} /> {lesson.estimatedMinutes} mnt
                                </span>
                                <span>{lesson.exerciseCount} soal</span>
                              </div>
                            </div>
                          </div>

                          <Link href={`/learn/${lesson.id}`} prefetch={true} className="shrink-0">
                            <Button3D
                              variant={
                                isCompleted
                                  ? "emerald"
                                  : isActive
                                  ? "blue"
                                  : "white"
                              }
                              size="sm"
                            >
                              {isCompleted ? "Latih Lagi" : "Mulai"}{" "}
                              <ArrowRight size={14} weight="bold" />
                            </Button3D>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <MascotBubble
              mood="thinking"
              message={`Unit pelajaran untuk ${activeLevel?.title ?? "level ini"} segera bertambah. Kamu sudah bisa mencoba Simulasi Ujian CBT atau Studio Aksara sekarang!`}
            />
          )}

          {/* Kartu Simulasi Ujian Level Ini (100% Gratis Terbuka) */}
          {activeLevel && activeLevel.examQuestionCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-blue-200/90 bg-blue-50/70 p-5 dark:border-blue-900 dark:bg-blue-950/30">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3B82F6] text-white">
                  <Exam size={24} weight="fill" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Simulasi Ujian CBT {activeLevel.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    100% gratis · Timer hitung mundur resmi &amp; laporan skor per skill.
                  </p>
                </div>
              </div>
              <Link href={`/exam/${langConfig.code}/${activeLevel.code}`} prefetch={true}>
                <Button3D variant="blue" size="sm">
                  Mulai Simulasi CBT <ArrowRight size={14} weight="bold" />
                </Button3D>
              </Link>
            </div>
          )}
        </div>

        {/* Panel Samping Desktop: Kesiapan Ujian, Misi Harian, SRS, Klinik Kesalahan, & Pengingat */}
        <aside className="space-y-4">
          {/* Widget Ringkas Kesiapan Ujian */}
          <div className="rounded-2xl border-2 border-blue-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                <ChartBar size={20} weight="fill" className="text-[#2563EB]" />
                <span>Kesiapan Ujian</span>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#2563EB] dark:bg-blue-950/60 dark:text-sky-400">
                {readinessData?.readinessScore ?? 0}%
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-all"
                style={{ width: `${Math.max(4, readinessData?.readinessScore ?? 0)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Status {activeLevel?.code.replace(/_/g, " ") ?? langConfig.name}:{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                {readinessData?.statusLabel ?? "Tahap Pondasi"}
              </strong>
            </p>
            <Link href="/analytics" prefetch={true} className="mt-3 block">
              <Button3D variant="white" fullWidth size="sm">
                Lihat Detail Analitik <ArrowRight size={14} weight="bold" />
              </Button3D>
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                <Target size={20} weight="fill" className="text-[#3B82F6]" />
                <span>Misi Harian &amp; Peti</span>
              </div>
              <Gift size={18} weight="fill" className="text-[#D97706]" />
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Target belajar: <strong>{data?.widgets.dailyGoalMins ?? 15} menit/hari</strong>. Selesaikan misi untuk klaim peti XP &amp; Gems.
            </p>
            <Link href="/quests" className="mt-3 block">
              <Button3D variant="amber" fullWidth size="sm">
                Buka Misi &amp; Peti Hadiah
              </Button3D>
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                <Cards size={20} weight="fill" className="text-[#D97706]" />
                <span>Ulasan SRS</span>
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-amber-800">
                {data?.widgets.dueSrsCount ?? 0} kartu
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Kartu jatuh tempo hari ini berbasis pengulangan berjarak SM-2.
            </p>
            <Link href="/review" className="mt-3 block">
              <Button3D variant="blue" fullWidth size="sm">
                Mulai Ulasan SRS
              </Button3D>
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                <FirstAidKit size={20} weight="fill" className="text-[#E11D48]" />
                <span>Klinik Kesalahan</span>
              </div>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-rose-700">
                {data?.widgets.unresolvedMistakesCount ?? 0} soal
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Latih kembali soal yang pernah salah hingga 2x benar beruntun.
            </p>
            <Link href="/mistakes" prefetch={true} className="mt-3 block">
              <Button3D variant="rose" fullWidth size="sm">
                Masuk Klinik Kesalahan
              </Button3D>
            </Link>
          </div>

          <StudyReminderToggle compact />
        </aside>
      </div>
    </div>
  );
}

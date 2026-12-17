"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ChartBar,
  Flame,
  Sparkle,
  Target,
  UserPlus,
} from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { StudyReminderToggle } from "@/components/pwa/StudyReminderToggle";
import { useGuestState } from "@/lib/guest-store";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

interface ReadinessPayload {
  isGuest: boolean;
  languageCode: string;
  level: {
    id: string;
    code: string;
    title: string;
    examQuestionCount: number;
  } | null;
  availableLevels: Array<{ id: string; code: string; title: string }>;
  readinessScore: number;
  statusLabel: "Tahap Pondasi" | "Hampir Siap" | "Siap Ujian";
  components: Array<{
    key: string;
    label: string;
    weight: number;
    score: number;
    detail: string;
  }>;
  skills: Array<{
    key: string;
    label: string;
    score: number;
  }>;
  heatmap30d: Array<{
    dateKey: string;
    label: string;
    xp: number;
    intensity: 0 | 1 | 2 | 3 | 4;
  }>;
  recommendation: {
    component: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

function CircularReadinessRing({
  score,
  statusLabel,
}: {
  score: number;
  statusLabel: string;
}) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    clamped >= 75 ? "#059669" : clamped >= 40 ? "#2563EB" : "#D97706";

  return (
    <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
      <svg className="h-40 w-40 -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-slate-100 dark:text-slate-800"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-3xl font-black text-slate-900 dark:text-white">
          {clamped}%
        </span>
        <span className="mt-0.5 text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
          {statusLabel}
        </span>
      </div>
    </div>
  );
}

const HEATMAP_COLORS: Record<number, string> = {
  0: "bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700",
  1: "bg-sky-200 border-sky-300 dark:bg-sky-900/70 dark:border-sky-800",
  2: "bg-blue-400 border-blue-500 dark:bg-blue-700 dark:border-blue-600",
  3: "bg-blue-600 border-blue-700 dark:bg-blue-500 dark:border-blue-400",
  4: "bg-emerald-500 border-emerald-600 dark:bg-emerald-500 dark:border-emerald-400",
};

export default function AnalyticsPage() {
  const guest = useGuestState();
  const [selectedLang, setSelectedLang] = useState<string>(guest.activeLangCode || "ko");
  const [selectedLevelCode, setSelectedLevelCode] = useState<string>("");

  const { data, isLoading } = useQuery<ReadinessPayload>({
    queryKey: ["analytics-readiness", selectedLang, selectedLevelCode],
    queryFn: async () => {
      const qs = new URLSearchParams({ lang: selectedLang });
      if (selectedLevelCode) qs.set("levelCode", selectedLevelCode);
      const res = await fetch(`/api/analytics/readiness?${qs.toString()}`);
      const json = await res.json();
      return json.data;
    },
  });

  const lang = getLanguageConfig(selectedLang);
  const activeDays30d = (data?.heatmap30d ?? []).filter((d) => d.xp > 0).length;
  const totalXp30d = (data?.heatmap30d ?? []).reduce((acc, d) => acc + d.xp, 0);

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: `/curriculum/${selectedLang}` },
          { label: "Analitik Kesiapan Ujian" },
        ]}
      />

      <div>
        <h1 className="flex items-center gap-2.5 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          <ChartBar size={30} weight="fill" className="text-[#2563EB]" />
          <span>Analitik Kesiapan Ujian ({lang.name})</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Pantau persentase kesiapan sertifikasi dari 4 indikator utama, breakdown 4 skill, dan konsistensi 30 hari terakhir.
        </p>
      </div>

      {/* Filter Bahasa */}
      <div className="flex flex-wrap gap-2">
        {LANGUAGE_LIST.map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLang(item.code);
              setSelectedLevelCode("");
            }}
            className={cn(
              "flex min-h-[38px] items-center gap-2 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition",
              selectedLang === item.code
                ? item.softBadgeClass
                : "border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            )}
          >
            <FlagSvg code={item.code} />
            <span>{item.name.replace("Bahasa ", "")}</span>
          </button>
        ))}
      </div>

      {/* Filter Level */}
      {data && data.availableLevels.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.availableLevels.map((lvl) => {
            const active = (data.level?.code ?? "") === lvl.code;
            return (
              <Button3D
                key={lvl.id}
                variant={active ? "blue" : "white"}
                size="xs"
                onClick={() => {
                  audioService.playPop();
                  setSelectedLevelCode(lvl.code);
                }}
              >
                {lvl.code.replace(/_/g, " ")}
              </Button3D>
            );
          })}
        </div>
      )}

      {data?.isGuest && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950/40">
          <span className="text-xs font-extrabold text-blue-900 dark:text-blue-200">
            Buat akun gratis agar riwayat progres, retensi SRS, nilai CBT, dan heatmap 30 harimu tercatat akurat di server.
          </span>
          <Link href="/register" prefetch={true}>
            <Button3D variant="blue" size="xs">
              <UserPlus size={14} weight="bold" /> Daftar Gratis
            </Button3D>
          </Link>
        </div>
      )}

      {isLoading && !data ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <Skeleton className="h-64 w-full rounded-3xl" />
          <Skeleton className="h-64 w-full rounded-3xl" />
        </div>
      ) : data ? (
        <>
          {/* 1. Kartu Hero Kesiapan & 2. Breakdown 4 Skill */}
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <CircularReadinessRing
                  score={data.readinessScore}
                  statusLabel={data.statusLabel}
                />
                <div className="flex-1 space-y-3">
                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold",
                        data.readinessScore >= 75
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : data.readinessScore >= 40
                          ? "border-blue-200 bg-blue-50 text-blue-700"
                          : "border-amber-200 bg-amber-50 text-amber-800"
                      )}
                    >
                      <Sparkle size={12} weight="fill" /> {data.statusLabel}
                    </span>
                    <h2 className="mt-1.5 text-lg font-black text-slate-900 dark:text-white">
                      {data.level?.title ?? lang.name}
                    </h2>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {data.components.map((comp) => (
                      <div
                        key={comp.key}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-700 dark:text-slate-200">
                          <span>{comp.label}</span>
                          <span className="font-mono text-[#2563EB] dark:text-sky-400">
                            {comp.score}%
                          </span>
                        </div>
                        <div className="mt-0.5 text-[10px] font-semibold text-slate-500">
                          Bobot {comp.weight}% · {comp.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Breakdown 4 Skill */}
            <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Breakdown 4 Skill Utama
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Pemetaan kekuatan dan celah belajarmu pada level {data.level?.code.replace(/_/g, " ")}.
              </p>

              <div className="mt-4 space-y-3.5">
                {data.skills.map((skill) => (
                  <div key={skill.key}>
                    <div className="mb-1 flex items-center justify-between text-xs font-extrabold">
                      <span className="text-slate-800 dark:text-slate-100">
                        {skill.label}
                      </span>
                      <span className="font-mono text-[#2563EB] dark:text-sky-400">
                        {skill.score}%
                      </span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          skill.score >= 75
                            ? "bg-emerald-500"
                            : skill.score >= 40
                            ? "bg-[#2563EB]"
                            : "bg-amber-500"
                        )}
                        style={{ width: `${Math.max(4, skill.score)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Heatmap Aktivitas 30 Hari */}
          <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
                  <Flame size={20} weight="fill" className="text-[#D97706]" />
                  <span>Heatmap Aktivitas 30 Hari Terakhir</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Aktif <strong>{activeDays30d} hari</strong> · Total{" "}
                  <strong className="font-mono">{totalXp30d} XP</strong> dalam 30 hari terakhir.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                <span>Rendah</span>
                {[0, 1, 2, 3, 4].map((lv) => (
                  <span
                    key={lv}
                    className={cn("h-3.5 w-3.5 rounded border", HEATMAP_COLORS[lv])}
                  />
                ))}
                <span>Tinggi</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-10 gap-2 sm:grid-cols-15">
              {data.heatmap30d.map((day) => (
                <div
                  key={day.dateKey}
                  title={`${day.label} (${day.dateKey}): ${day.xp} XP`}
                  className={cn(
                    "group relative flex h-9 flex-col items-center justify-center rounded-xl border text-[10px] font-mono font-bold transition hover:scale-105",
                    HEATMAP_COLORS[day.intensity],
                    day.intensity >= 2 ? "text-white" : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  <span>{day.dateKey.slice(8)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Rekomendasi Fokus Otomatis & Pengingat Harian */}
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col justify-between gap-4 rounded-3xl border-2 border-blue-200/90 bg-blue-50/70 p-6 dark:border-blue-900 dark:bg-blue-950/30 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white">
                  <Target size={24} weight="fill" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                    Rekomendasi Fokus Otomatis
                  </div>
                  <h3 className="mt-0.5 text-base font-black text-slate-900 dark:text-white">
                    {data.recommendation.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {data.recommendation.description}
                  </p>
                </div>
              </div>

              <Link
                href={data.recommendation.ctaHref}
                prefetch={true}
                onClick={() => audioService.playPop()}
                className="shrink-0"
              >
                <Button3D variant="blue" size="sm">
                  {data.recommendation.ctaLabel} <ArrowRight size={14} weight="bold" />
                </Button3D>
              </Link>
            </div>

            <StudyReminderToggle />
          </div>
        </>
      ) : null}
    </div>
  );
}

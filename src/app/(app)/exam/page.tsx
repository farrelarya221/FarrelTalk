"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Clock,
  Exam,
  ShieldCheck,
} from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

interface ExamLevelSummary {
  id: string;
  code: string;
  title: string;
  description: string;
  examQuestionCount: number;
  examConfigJson: {
    durationMinutes?: number;
    sections?: string[];
    totalQuestions?: number;
    maxScore?: number;
    passThreshold?: number;
  } | null;
}

export default function ExamCenterPage() {
  const [selectedLang, setSelectedLang] = useState("ko");

  const { data, isLoading, isFetching } = useQuery<{
    languageCode?: string;
    levels: ExamLevelSummary[];
  }>({
    queryKey: ["curriculum", selectedLang],
    placeholderData: undefined,
    queryFn: async () => {
      const res = await fetch(`/api/curriculum?lang=${selectedLang}`);
      const json = await res.json();
      return json.data;
    },
  });

  const lang = getLanguageConfig(selectedLang);
  const isSwitchingLang = isLoading || (isFetching && !data);
  const levels = data?.levels ?? [];

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: `/curriculum/${selectedLang}` },
          { label: `Simulasi Ujian · ${lang.name}` },
        ]}
      />

      <div>
        <h1 className="flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          <Exam size={30} weight="fill" className="text-[#3B82F6]" />
          <span>Pusat Simulasi Ujian CBT ({lang.name})</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          100% gratis untuk semua level ujian: timer hitung mundur, peta nomor soal CBT, batas putar audio 2x, dan skor per kemampuan.
        </p>
      </div>

      {/* Filter Bahasa */}
      <div className="flex flex-wrap gap-2">
        {LANGUAGE_LIST.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLang(l.code);
            }}
            className={cn(
              "flex min-h-[38px] items-center gap-2 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition",
              selectedLang === l.code
                ? l.softBadgeClass
                : "border-slate-200/90 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            )}
          >
            <FlagSvg code={l.code} />
            <span>{l.name.replace("Bahasa ", "")}</span>
          </button>
        ))}
      </div>

      {isSwitchingLang ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {levels.map((lvl) => {
            const cfg = lvl.examConfigJson;
            const hasQuestions = lvl.examQuestionCount > 0;
            return (
              <div
                key={lvl.id}
                className={cn(
                  "flex flex-col justify-between rounded-3xl border-2 p-5 shadow-[0_4px_0_0_#E2E8F0] dark:bg-slate-900",
                  hasQuestions
                    ? "border-slate-200/90 bg-white dark:border-slate-800"
                    : "border-dashed border-slate-200 bg-slate-50/80 opacity-85 dark:border-slate-800"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-full border px-3 py-0.5 font-mono text-xs font-extrabold",
                        lang.softBadgeClass
                      )}
                    >
                      {lvl.code.replace(/_/g, " ")}
                    </span>
                    {hasQuestions ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                        <ShieldCheck size={13} weight="fill" /> 100% Gratis ({lvl.examQuestionCount} Soal)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                        Segera Hadir
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-lg font-black text-slate-900 dark:text-white">
                    {lvl.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {lvl.description}
                  </p>

                  {cfg && (
                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center dark:bg-slate-800/70">
                      <div>
                        <div className="flex items-center justify-center gap-1 font-mono text-sm font-black text-slate-900 dark:text-white">
                          <Clock size={14} /> {cfg.durationMinutes ?? 60}m
                        </div>
                        <div className="text-[10px] font-bold text-slate-500">Durasi</div>
                      </div>
                      <div>
                        <div className="font-mono text-sm font-black text-[#0284C7]">
                          {cfg.passThreshold ?? 100}/{cfg.maxScore ?? 200}
                        </div>
                        <div className="text-[10px] font-bold text-slate-500">Ambang Lulus</div>
                      </div>
                      <div>
                        <div className="font-mono text-sm font-black text-slate-900 dark:text-white">
                          {(cfg.sections ?? []).length} Sesi
                        </div>
                        <div className="text-[10px] font-bold text-slate-500">
                          {(cfg.sections ?? []).map((s) => s[0]).join("+")}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  {hasQuestions ? (
                    <Link href={`/exam/${lang.code}/${lvl.code}`}>
                      <Button3D variant="blue" fullWidth size="sm">
                        Buka Ruang Ujian CBT <ArrowRight size={15} weight="bold" />
                      </Button3D>
                    </Link>
                  ) : (
                    <Button3D variant="white" fullWidth size="sm" disabled>
                      Paket Soal Segera Hadir
                    </Button3D>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Fire, Lightning, Trophy } from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  activeLangCode: string;
  xp: number;
  streakCount: number;
  isCurrentUser: boolean;
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<"weekly" | "alltime">("weekly");

  const { data, isLoading } = useQuery<{
    period: string;
    entries: LeaderboardEntry[];
  }>({
    queryKey: ["leaderboard", period],
    queryFn: async () => {
      const res = await fetch(`/api/gamification/leaderboard?period=${period}`);
      const json = await res.json();
      return json.data;
    },
  });

  const entries = data?.entries ?? [];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Papan Peringkat" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            <Trophy size={30} weight="fill" className="text-[#D97706]" />
            <span>Papan Peringkat Pembelajar</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Raih XP dari pelajaran, ulasan SRS, Klinik Kesalahan, dan simulasi ujian untuk naik peringkat!
          </p>
        </div>

        <div className="flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {[
            { id: "weekly", label: "Mingguan (7 Hari)" },
            { id: "alltime", label: "Sepanjang Waktu" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                audioService.playPop();
                setPeriod(tab.id as "weekly" | "alltime");
              }}
              className={cn(
                "min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition",
                period === tab.id
                  ? "bg-[#3B82F6] text-white"
                  : "text-slate-500 dark:text-slate-400"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border-2 border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {entries.map((entry) => {
              const lang = getLanguageConfig(entry.activeLangCode);
              const medalColor =
                entry.rank === 1
                  ? "bg-amber-400 text-amber-950"
                  : entry.rank === 2
                  ? "bg-slate-300 text-slate-900"
                  : entry.rank === 3
                  ? "bg-amber-700 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

              return (
                <div
                  key={entry.userId}
                  className={cn(
                    "flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5",
                    entry.isCurrentUser &&
                      "bg-blue-50/80 dark:bg-blue-950/30"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-black",
                        medalColor
                      )}
                    >
                      {entry.rank}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-black text-slate-900 dark:text-white">
                          {entry.name}
                        </span>
                        {entry.isCurrentUser && (
                          <span className="rounded-full bg-[#3B82F6] px-2 py-0.5 text-[10px] font-extrabold text-white">
                            Kamu
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <FlagSvg code={lang.code} className="h-3.5 w-5" />
                          <span>{lang.name}</span>
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 font-mono font-bold text-[#D97706]">
                          <Fire size={13} weight="fill" /> {entry.streakCount}h
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-sm font-black text-blue-700">
                    <Lightning size={15} weight="fill" />
                    <span>{entry.xp} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

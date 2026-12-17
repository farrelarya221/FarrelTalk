"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Diamond,
  Fire,
  Lightning,
  Medal,
  Snowflake,
  Target,
  UserPlus,
} from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { triggerRewardHaptic } from "@/lib/haptics";

interface QuestsPayload {
  isGuest?: boolean;
  dateKey: string;
  streak: {
    count: number;
    freezeCount: number;
    xpTotal: number;
    gems: number;
  };
  quests: Array<{
    id: string;
    code: string;
    title: string;
    targetValue: number;
    currentValue: number;
    xpReward: number;
    gemsReward: number;
    isCompleted: boolean;
    isClaimed: boolean;
    canClaim: boolean;
  }>;
  achievements: Array<{
    id: string;
    code: string;
    title: string;
    description: string;
    iconKey: string;
    isUnlocked: boolean;
    unlockedAt: string | null;
  }>;
}

/**
 * Ilustrasi Peti Hadiah Interaktif (QuestChestIllustration - Spesifikasi 3.11)
 */
function QuestChestIllustration({
  state,
}: {
  state: "locked" | "ready" | "opened";
}) {
  return (
    <motion.div
      animate={
        state === "ready"
          ? { y: [0, -5, 0], rotate: [0, -3, 3, 0] }
          : { y: 0, rotate: 0 }
      }
      transition={
        state === "ready"
          ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.2 }
      }
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-200 bg-amber-50 shadow-2xs"
    >
      <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
        {state === "opened" ? (
          <>
            {/* Tutup peti terbuka + kilau Gems */}
            <path
              d="M12 24 L20 10 L44 10 L52 24 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            <polygon points="32,12 37,20 32,26 27,20" fill="#38BDF8" />
            <circle cx="22" cy="18" r="2.5" fill="#FDE047" />
            <circle cx="42" cy="18" r="2.5" fill="#FDE047" />
            <rect
              x="12"
              y="26"
              width="40"
              height="26"
              rx="5"
              fill="#D97706"
              stroke="#92400E"
              strokeWidth="2.5"
            />
            <rect x="28" y="26" width="8" height="10" rx="2" fill="#FDE047" />
          </>
        ) : (
          <>
            {/* Peti tertutup */}
            <path
              d="M12 28 C12 18, 52 18, 52 28 Z"
              fill={state === "ready" ? "#F59E0B" : "#CBD5E1"}
              stroke={state === "ready" ? "#B45309" : "#64748B"}
              strokeWidth="2.5"
            />
            <rect
              x="12"
              y="28"
              width="40"
              height="24"
              rx="5"
              fill={state === "ready" ? "#D97706" : "#94A3B8"}
              stroke={state === "ready" ? "#92400E" : "#475569"}
              strokeWidth="2.5"
            />
            <rect
              x="28"
              y="25"
              width="8"
              height="11"
              rx="2"
              fill={state === "ready" ? "#FDE047" : "#E2E8F0"}
            />
          </>
        )}
      </svg>
    </motion.div>
  );
}

export default function QuestsPage() {
  const queryClient = useQueryClient();
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const { data, isLoading } = useQuery<QuestsPayload>({
    queryKey: ["quests"],
    queryFn: async () => {
      const res = await fetch("/api/gamification/quests");
      const json = await res.json();
      return json.data;
    },
  });

  const handleClaim = async (questId: string) => {
    setClaimingId(questId);
    setToast(null);
    try {
      const res = await fetch("/api/gamification/quests/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questId }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        audioService.playChestClaim();
        triggerRewardHaptic();
        setToast(
          `Peti Misi Terbuka! Kamu meraih +${json.data.xpAwarded} XP dan +${json.data.gemsAwarded} Gems!`
        );
        queryClient.invalidateQueries({ queryKey: ["quests"] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setClaimingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-44 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Misi & Peti Hadiah" },
        ]}
      />

      <div>
        <h1 className="flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          <Target size={30} weight="fill" className="text-[#3B82F6]" />
          <span>Misi Harian &amp; Peti Hadiah</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Selesaikan 3 misi harian (reset otomatis pukul 00:00 WIB) untuk membuka peti XP &amp; Gems.
        </p>
      </div>

      {data?.isGuest && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-blue-200 bg-blue-50 px-4 py-3">
          <span className="text-xs font-extrabold text-blue-900">
            Daftar akun gratis agar progres Misi Harian &amp; klaim Peti Gems tersimpan permanen.
          </span>
          <Link href="/register">
            <Button3D variant="blue" size="xs">
              <UserPlus size={14} weight="bold" /> Daftar Gratis
            </Button3D>
          </Link>
        </div>
      )}

      {/* Ringkasan Streak, Freeze, XP, & Gems */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="flex items-center gap-3 rounded-2xl border-2 border-amber-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D97706] text-white">
            <Fire size={22} weight="fill" />
          </div>
          <div>
            <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
              {data?.streak.count ?? 1} Hari
            </div>
            <div className="text-[11px] font-bold text-slate-500">Streak Api</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-600 text-white">
            <Snowflake size={22} weight="fill" />
          </div>
          <div>
            <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
              {data?.streak.freezeCount ?? 1}x
            </div>
            <div className="text-[11px] font-bold text-slate-500">Streak Freeze</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B82F6] text-white">
            <Lightning size={22} weight="fill" />
          </div>
          <div>
            <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
              {data?.streak.xpTotal ?? 0} XP
            </div>
            <div className="text-[11px] font-bold text-slate-500">Total XP</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0284C7] text-white">
            <Diamond size={22} weight="fill" />
          </div>
          <div>
            <div className="font-mono text-xl font-black text-slate-900 dark:text-white">
              {data?.streak.gems ?? 25}
            </div>
            <div className="text-[11px] font-bold text-slate-500">Total Gems</div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-sm font-black text-emerald-800">
          🎁 {toast}
        </div>
      )}

      {/* 3 Misi Harian dengan QuestChestIllustration */}
      <div className="space-y-3 rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            Misi Hari Ini ({(data?.quests ?? []).length})
          </h2>
          {data?.dateKey && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {data.dateKey} · Reset 00:00 WIB
            </span>
          )}
        </div>

        {(data?.quests ?? []).length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-800/60">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Misi harian siap aktif begitu kamu mulai sesi belajar hari ini.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {data?.isGuest
                ? "Di Mode Tamu, kamu tetap bisa belajar bebas dan daftar gratis kapan saja untuk mengklaim peti XP & Gems."
                : "Selesaikan pelajaran di Kurikulum atau ulas kartu SRS untuk mengisi progres misi."}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Link href="/curriculum" prefetch={true}>
                <Button3D variant="blue" size="xs">
                  Mulai Belajar di Kurikulum
                </Button3D>
              </Link>
              {data?.isGuest && (
                <Link href="/register" prefetch={true}>
                  <Button3D variant="white" size="xs">
                    Daftar Gratis
                  </Button3D>
                </Link>
              )}
            </div>
          </div>
        ) : (
        <div className="space-y-3">
          {(data?.quests ?? []).map((q) => {
            const pct = Math.min(
              100,
              Math.round((q.currentValue / q.targetValue) * 100)
            );
            const chestState = q.isClaimed
              ? "opened"
              : q.canClaim
              ? "ready"
              : "locked";

            return (
              <div
                key={q.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70 sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-4">
                  <QuestChestIllustration state={chestState} />

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">
                        {q.title}
                      </h3>
                      <span className="font-mono text-xs font-extrabold text-[#D97706]">
                        +{q.xpReward} XP · +{q.gemsReward} Gems
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className={`h-full rounded-full transition-all ${
                          q.isCompleted ? "bg-[#059669]" : "bg-[#3B82F6]"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="font-mono text-xs font-bold text-slate-500">
                      Progres: {q.currentValue} / {q.targetValue}
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {q.isClaimed ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3.5 py-2 text-xs font-extrabold text-emerald-700">
                      <CheckCircle size={16} weight="fill" /> Peti Terbuka
                    </span>
                  ) : q.canClaim ? (
                    <Button3D
                      variant="amber"
                      size="sm"
                      disabled={claimingId === q.id}
                      onClick={() => handleClaim(q.id)}
                    >
                      {claimingId === q.id ? "Membuka..." : "Buka Peti Hadiah"}
                    </Button3D>
                  ) : data?.isGuest ? (
                    <Link href="/register" prefetch={true}>
                      <Button3D variant="white" size="xs">
                        Daftar untuk Klaim
                      </Button3D>
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                      Belum Selesai
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* Lencana Pencapaian */}
      <div className="space-y-4 rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-lg font-black text-slate-900 dark:text-white">
          <Medal size={22} weight="fill" className="text-[#D97706]" />
          <span>Lencana Pencapaian</span>
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.achievements ?? []).map((ach) => (
            <div
              key={ach.id}
              className={`rounded-2xl border-2 p-4 ${
                ach.isUnlocked
                  ? "border-amber-300 bg-amber-50/70"
                  : "border-slate-200 bg-slate-50 opacity-70 dark:border-slate-800 dark:bg-slate-900/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <Medal
                  size={24}
                  weight="fill"
                  className={ach.isUnlocked ? "text-[#D97706]" : "text-slate-400"}
                />
                {ach.isUnlocked && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    Terbuka
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 text-sm font-black text-slate-900 dark:text-white">
                {ach.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

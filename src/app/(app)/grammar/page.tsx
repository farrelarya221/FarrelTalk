"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookBookmark, Sparkle } from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";
import { OFFICIAL_LEVEL_CODES } from "@/lib/vocab-meta";

interface GrammarItem {
  id: string;
  languageCode: string;
  levelCode: string;
  slug: string;
  pattern: string;
  title: string;
  summary: string;
  honorificsJson: {
    banmal?: string;
    haeyoche?: string;
    hasipsioche?: string;
  } | null;
}

export default function GrammarListPage() {
  const [selectedLang, setSelectedLang] = useState<string>("ko");
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");

  const { data, isLoading, isFetching } = useQuery<{
    items: GrammarItem[];
    languageCode: string;
  }>({
    queryKey: ["grammar-points", selectedLang],
    placeholderData: undefined,
    queryFn: async () => {
      const res = await fetch(
        `/api/curriculum/grammar-points?lang=${encodeURIComponent(selectedLang)}`
      );
      const json = await res.json();
      return json.data;
    },
  });

  const langCfg = getLanguageConfig(selectedLang);
  const isSwitchingLang =
    isLoading || (isFetching && data?.languageCode !== selectedLang);
  const allItems = useMemo(
    () => (data?.languageCode === selectedLang ? data.items ?? [] : []),
    [data, selectedLang]
  );

  const levelBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of allItems) {
      counts.set(item.levelCode, (counts.get(item.levelCode) ?? 0) + 1);
    }
    const official = OFFICIAL_LEVEL_CODES[langCfg.code] ?? [];
    const seen = new Set<string>();
    const list: Array<{ code: string; count: number }> = [];
    for (const code of official) {
      seen.add(code);
      const count = counts.get(code) ?? 0;
      if (count > 0) list.push({ code, count });
    }
    for (const [code, count] of counts.entries()) {
      if (!seen.has(code)) list.push({ code, count });
    }
    return list;
  }, [allItems, langCfg.code]);

  const items = useMemo(
    () =>
      selectedLevel === "ALL"
        ? allItems
        : allItems.filter((i) => i.levelCode === selectedLevel),
    [allItems, selectedLevel]
  );

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: `Tata Bahasa · ${langCfg.name}` },
        ]}
      />

      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          Pustaka Tata Bahasa ({langCfg.name})
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Rumus pola kalimat bahasa Indonesia, contoh ber-audio, tabel kesopanan Korea (Banmal / Haeyoche / Hasipsioche), dan kuis cepat.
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
              setSelectedLevel("ALL");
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

      {levelBuckets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLevel("ALL");
            }}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-extrabold transition",
              selectedLevel === "ALL"
                ? "bg-[#0F172A] text-white dark:bg-sky-600"
                : "border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            )}
          >
            Semua Level ({allItems.length})
          </button>
          {levelBuckets.map(({ code, count }) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                audioService.playPop();
                setSelectedLevel(code);
              }}
              className={cn(
                "rounded-xl px-3 py-1.5 font-mono text-xs font-extrabold transition",
                selectedLevel === code
                  ? "bg-[#3B82F6] text-white"
                  : "border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              )}
            >
              {code.replace(/_/g, " ")} ({count})
            </button>
          ))}
        </div>
      )}

      {isSwitchingLang ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-44 w-full" />
          <Skeleton className="h-44 w-full" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          Belum ada poin tata bahasa untuk filter ini.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/grammar/${item.id}`}
              className="group flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] transition hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-extrabold",
                      langCfg.softBadgeClass
                    )}
                  >
                    {item.levelCode.replace(/_/g, " ")}
                  </span>
                  {item.honorificsJson && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-700">
                      <Sparkle size={12} weight="fill" /> Tabel Honorifics
                    </span>
                  )}
                </div>

                <div
                  className={`mt-3 text-xl font-black text-slate-900 dark:text-white ${langCfg.fontClass}`}
                >
                  {item.pattern}
                </div>
                <h2 className="mt-1 text-sm font-bold text-[#3B82F6]">
                  {item.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-extrabold text-[#3B82F6] dark:border-slate-800">
                <span className="flex items-center gap-1.5">
                  <BookBookmark size={15} weight="fill" /> Pelajari &amp; Kuis Cepat
                </span>
                <ArrowRight
                  size={16}
                  weight="bold"
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

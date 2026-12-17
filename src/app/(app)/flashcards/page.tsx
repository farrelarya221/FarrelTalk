"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ArrowsClockwise,
  CheckCircle,
  Eye,
  EyeSlash,
  Gauge,
  MagnifyingGlass,
  PlusCircle,
  SpeakerHigh,
  StackPlus,
} from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";

interface FlashcardItem {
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
  inSrsDeck: boolean;
}

function parseThemeTag(note: string | null): {
  theme: string | null;
  cleanNote: string | null;
} {
  if (!note) return { theme: null, cleanNote: null };
  const match = note.match(/^\[Tema:\s*([^\]]+)\]\s*(.*)$/);
  if (!match) return { theme: null, cleanNote: note };
  return {
    theme: match[1].trim(),
    cleanNote: match[2].trim() || null,
  };
}

export default function FlashcardsPage() {
  const queryClient = useQueryClient();
  const [selectedLang, setSelectedLang] = useState("ko");
  const [selectedLevel, setSelectedLevel] = useState("ALL");
  const [selectedTheme, setSelectedTheme] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [hideRomanization, setHideRomanization] = useState(false);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [enrollingId, setEnrollingId] = useState<string | null>(null);
  const [batchEnrolling, setBatchEnrolling] = useState(false);

  const { data, isLoading } = useQuery<{
    isGuest?: boolean;
    items: FlashcardItem[];
  }>({
    queryKey: ["flashcards", selectedLang],
    queryFn: async () => {
      const res = await fetch(`/api/flashcards?lang=${selectedLang}`);
      const json = await res.json();
      return json.data;
    },
  });

  const lang = getLanguageConfig(selectedLang);
  const items = useMemo(() => data?.items ?? [], [data?.items]);

  const levelBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.levelCode, (counts.get(item.levelCode) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [items]);

  const themeBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      const { theme } = parseThemeTag(item.pronunciationNote);
      if (theme) {
        counts.set(theme, (counts.get(theme) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries());
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((fc) => {
      if (selectedLevel !== "ALL" && fc.levelCode !== selectedLevel) return false;
      if (selectedTheme !== "ALL") {
        const { theme } = parseThemeTag(fc.pronunciationNote);
        if (theme !== selectedTheme) return false;
      }
      if (!q) return true;
      return (
        fc.front.toLowerCase().includes(q) ||
        fc.meaning.toLowerCase().includes(q) ||
        (fc.reading?.toLowerCase().includes(q) ?? false) ||
        (fc.pronunciationNote?.toLowerCase().includes(q) ?? false) ||
        (fc.exampleSentence?.toLowerCase().includes(q) ?? false) ||
        (fc.exampleMeaning?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [items, selectedLevel, selectedTheme, searchTerm]);

  const unenrolledVisibleIds = useMemo(
    () => filteredItems.filter((fc) => !fc.inSrsDeck).map((fc) => fc.id),
    [filteredItems]
  );

  const handleToggleFlip = (id: string) => {
    audioService.playCardFlip();
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleEnroll = async (flashcardId: string) => {
    setEnrollingId(flashcardId);
    try {
      const res = await fetch("/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flashcardId }),
      });
      if (res.ok) {
        audioService.playSuccess();
        queryClient.invalidateQueries({ queryKey: ["flashcards", selectedLang] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setEnrollingId(null);
    }
  };

  const handleBatchEnroll = async () => {
    if (unenrolledVisibleIds.length === 0) return;
    setBatchEnrolling(true);
    try {
      const res = await fetch("/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flashcardIds: unenrolledVisibleIds.slice(0, 250) }),
      });
      if (res.ok) {
        audioService.playSuccess();
        queryClient.invalidateQueries({ queryKey: ["flashcards", selectedLang] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    } finally {
      setBatchEnrolling(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: `/curriculum/${selectedLang}` },
          { label: `Flashcard 3D · ${lang.name}` },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
              Dek Flashcard 3D ({lang.name})
            </h1>
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-xs font-extrabold text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
              {items.length} Kosakata
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Ketuk kartu untuk membalik animasi 3D, dengarkan pelafalan, atau masukkan ke antrean SRS harianmu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
          <Link href="/review">
            <Button3D variant="blue" size="sm">
              Buka Ulasan SRS
            </Button3D>
          </Link>
        </div>
      </div>

      {/* Filter Bahasa dengan SVG Flag */}
      <div className="flex flex-wrap gap-2">
        {LANGUAGE_LIST.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLang(l.code);
              setSelectedLevel("ALL");
              setSelectedTheme("ALL");
              setSearchTerm("");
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

      {/* Filter Level + Pencarian + Tambah Semua ke SRS */}
      <div className="flex flex-col gap-3 rounded-3xl border-2 border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLevel("ALL");
            }}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-xs font-extrabold transition",
              selectedLevel === "ALL"
                ? "border-sky-600 bg-sky-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            Semua Level ({items.length})
          </button>
          {levelBuckets.map(([lvlCode, count]) => (
            <button
              key={lvlCode}
              type="button"
              onClick={() => {
                audioService.playPop();
                setSelectedLevel(lvlCode);
              }}
              className={cn(
                "rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold transition",
                selectedLevel === lvlCode
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {lvlCode.replace(/_/g, " ")} ({count})
            </button>
          ))}
        </div>

        {themeBuckets.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
            <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Tema:
            </span>
            <button
              type="button"
              onClick={() => {
                audioService.playPop();
                setSelectedTheme("ALL");
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition",
                selectedTheme === "ALL"
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              Semua Tema
            </button>
            {themeBuckets.map(([themeName, count]) => (
              <button
                key={themeName}
                type="button"
                onClick={() => {
                  audioService.playPop();
                  setSelectedTheme(themeName);
                }}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition",
                  selectedTheme === themeName
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {themeName} ({count})
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <MagnifyingGlass
              size={16}
              weight="bold"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Cari kosakata ${lang.name.replace("Bahasa ", "")}, romanisasi, atau arti...`}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {!data?.isGuest && unenrolledVisibleIds.length > 0 && (
            <Button3D
              variant="success"
              size="sm"
              disabled={batchEnrolling}
              onClick={handleBatchEnroll}
            >
              <StackPlus size={16} weight="bold" />
              {batchEnrolling
                ? "Menambahkan..."
                : `Tambah Semua ke SRS (${unenrolledVisibleIds.length})`}
            </Button3D>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-56 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center text-sm font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Tidak ada kosakata yang cocok dengan kata kunci &ldquo;{searchTerm}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredItems.map((fc) => {
            const isFlipped = Boolean(flippedMap[fc.id]);
            const { theme: cardTheme, cleanNote } = parseThemeTag(fc.pronunciationNote);
            return (
              <div
                key={fc.id}
                className="flex flex-col gap-2.5"
                style={{ perspective: 1000 }}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.38, ease: "easeOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                  onClick={() => handleToggleFlip(fc.id)}
                  className="relative min-h-[225px] cursor-pointer rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                >
                  {/* SISI DEPAN */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-extrabold",
                            lang.softBadgeClass
                          )}
                        >
                          {fc.levelCode.replace(/_/g, " ")}
                        </span>
                        {cardTheme && (
                          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                            {cardTheme}
                          </span>
                        )}
                      </div>
                      <div
                        className="flex gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            speakText(fc.front, {
                              lang: lang.speechLang,
                              rate: 1.0,
                              audioUrl: fc.audioUrl,
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 hover:bg-sky-200"
                          aria-label="Putar audio normal"
                        >
                          <SpeakerHigh size={17} weight="fill" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(fc.front, {
                              lang: lang.speechLang,
                              rate: 0.75,
                              audioUrl: fc.audioUrl,
                            })
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
                          aria-label="Putar audio lambat"
                        >
                          <Gauge size={17} weight="bold" />
                        </button>
                      </div>
                    </div>

                    <div className="my-5 text-center">
                      <div
                        className={cn(
                          "text-3xl font-black text-slate-900 dark:text-white sm:text-4xl",
                          lang.fontClass
                        )}
                      >
                        {fc.front}
                      </div>
                      {!hideRomanization && fc.reading && (
                        <div className="mt-1.5 font-mono text-xs font-semibold text-slate-500">
                          {fc.reading}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold text-slate-400">
                      <ArrowsClockwise size={14} weight="bold" /> Ketuk untuk balik arti
                    </div>
                  </div>

                  {/* SISI BELAKANG */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-blue-50/90 p-5 dark:bg-slate-800"
                  >
                    <div>
                      <div className="text-xs font-extrabold uppercase text-blue-600 dark:text-blue-400">
                        Arti &amp; Catatan Pelafalan
                      </div>
                      <div className="mt-1 text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                        {fc.meaning}
                      </div>
                      {cleanNote && (
                        <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                          🔊 {cleanNote}
                        </div>
                      )}
                      {fc.exampleSentence && (
                        <div className="mt-2.5 border-t border-blue-200/70 pt-2 text-xs dark:border-slate-700">
                          <div className={cn("font-bold text-slate-900 dark:text-white", lang.fontClass)}>
                            {fc.exampleSentence}
                          </div>
                          {fc.exampleMeaning && (
                            <div className="text-slate-600 dark:text-slate-300">
                              {fc.exampleMeaning}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="text-center text-[11px] font-extrabold text-blue-600 dark:text-blue-300">
                      Ketuk untuk kembali ke sisi depan
                    </div>
                  </div>
                </motion.div>

                {/* Tombol Enroll SRS */}
                {data?.isGuest ? (
                  <Link href="/register">
                    <Button3D variant="white" size="xs" fullWidth>
                      Daftar Gratis untuk Simpan ke SRS
                    </Button3D>
                  </Link>
                ) : fc.inSrsDeck ? (
                  <div className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-1.5 text-xs font-extrabold text-emerald-700">
                    <CheckCircle size={15} weight="fill" /> Aktif di Dek SRS Harian
                  </div>
                ) : (
                  <Button3D
                    variant="white"
                    size="xs"
                    fullWidth
                    disabled={enrollingId === fc.id}
                    onClick={() => handleEnroll(fc.id)}
                  >
                    <PlusCircle size={15} weight="bold" />
                    {enrollingId === fc.id ? "Menambahkan..." : "Tambahkan ke Dek SRS"}
                  </Button3D>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

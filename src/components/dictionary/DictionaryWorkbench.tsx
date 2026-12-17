"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  BookmarkSimple,
  BookOpenText,
  CheckCircle,
  MagnifyingGlass,
  PlusCircle,
  SpeakerHigh,
} from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { Skeleton } from "@/components/ui/Skeleton";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

interface DictVocabItem {
  id: string;
  languageCode: string;
  levelCode: string;
  front: string;
  reading: string | null;
  pronunciationNote: string | null;
  meaning: string;
  exampleSentence: string | null;
  exampleMeaning: string | null;
  inSrs: boolean;
  isBookmarked: boolean;
}

interface DictGrammarItem {
  id: string;
  languageCode: string;
  levelCode: string;
  slug: string;
  pattern: string;
  title: string;
  summary: string;
  isBookmarked: boolean;
}

interface DictSearchPayload {
  isGuest: boolean;
  languageCode: string;
  query: string;
  vocab: DictVocabItem[];
  grammar: DictGrammarItem[];
}

type FilterTab = "all" | "vocab" | "grammar" | "bookmarks";

function stripThemeTag(note: string | null): string | null {
  if (!note) return null;
  return note.replace(/^\[Tema:\s*[^\]]+\]\s*/, "").trim() || null;
}

export function DictionaryWorkbench({
  initialLang = "ko",
  compact = false,
  onNavigate,
}: {
  initialLang?: string;
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const queryClient = useQueryClient();
  const [selectedLang, setSelectedLang] = useState(initialLang);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [rawInput, setRawInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const isComposingRef = useRef(false);

  // Optimistic local overrides agar klik Bookmark & +SRS terasa instan
  const [optimisticBookmarks, setOptimisticBookmarks] = useState<Record<string, boolean>>({});
  const [optimisticSrs, setOptimisticSrs] = useState<Record<string, boolean>>({});
  const [addingSrsId, setAddingSrsId] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedLang(initialLang);
  }, [initialLang]);

  // Debounce 250ms sambil menghormati IME composition (Hangul/Kana/Pinyin)
  useEffect(() => {
    if (isComposingRef.current) return;
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawInput.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [rawInput]);

  const { data, isLoading } = useQuery<DictSearchPayload>({
    queryKey: ["dictionary", selectedLang, activeTab, debouncedQuery],
    queryFn: async () => {
      const qs = new URLSearchParams({
        lang: selectedLang,
        type: activeTab,
      });
      if (debouncedQuery) qs.set("q", debouncedQuery);
      const res = await fetch(`/api/dictionary/search?${qs.toString()}`);
      const json = await res.json();
      return json.data;
    },
  });

  const lang = getLanguageConfig(selectedLang);
  const vocabList = data?.vocab ?? [];
  const grammarList = data?.grammar ?? [];

  const handleToggleBookmark = async (
    targetType: "FLASHCARD" | "GRAMMAR",
    targetId: string,
    currentlyBookmarked: boolean
  ) => {
    const key = `${targetType}:${targetId}`;
    audioService.playPop();
    setAuthNotice(null);

    if (data?.isGuest) {
      setAuthNotice("Daftar akun gratis terlebih dahulu untuk menyimpan Bookmark.");
      return;
    }

    setOptimisticBookmarks((prev) => ({ ...prev, [key]: !currentlyBookmarked }));

    try {
      const res = await fetch("/api/bookmarks/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          languageCode: selectedLang,
          targetType,
          targetId,
        }),
      });
      if (!res.ok) {
        setOptimisticBookmarks((prev) => ({ ...prev, [key]: currentlyBookmarked }));
      } else {
        queryClient.invalidateQueries({ queryKey: ["dictionary"] });
      }
    } catch {
      setOptimisticBookmarks((prev) => ({ ...prev, [key]: currentlyBookmarked }));
    }
  };

  const handleAddToSrs = async (flashcardId: string) => {
    audioService.playPop();
    setAuthNotice(null);

    if (data?.isGuest) {
      setAuthNotice("Daftar akun gratis terlebih dahulu untuk menambahkan kata ke dek SRS harian.");
      return;
    }

    setAddingSrsId(flashcardId);
    setOptimisticSrs((prev) => ({ ...prev, [flashcardId]: true }));
    try {
      const res = await fetch("/api/dictionary/add-to-srs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flashcardId }),
      });
      if (res.ok) {
        audioService.playSuccess();
        queryClient.invalidateQueries({ queryKey: ["dictionary"] });
        queryClient.invalidateQueries({ queryKey: ["me"] });
        queryClient.invalidateQueries({ queryKey: ["srs-due"] });
      } else {
        setOptimisticSrs((prev) => ({ ...prev, [flashcardId]: false }));
      }
    } catch {
      setOptimisticSrs((prev) => ({ ...prev, [flashcardId]: false }));
    } finally {
      setAddingSrsId(null);
    }
  };

  const tabs: Array<{ id: FilterTab; label: string }> = [
    { id: "all", label: "Semua" },
    { id: "vocab", label: "Kosakata" },
    { id: "grammar", label: "Tata Bahasa" },
    { id: "bookmarks", label: "Bookmark Saya" },
  ];

  return (
    <div className="space-y-4">
      {/* Pilih Bahasa */}
      <div className="flex flex-wrap gap-1.5">
        {LANGUAGE_LIST.map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => {
              audioService.playPop();
              setSelectedLang(item.code);
            }}
            className={cn(
              "flex min-h-[36px] items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-xs font-extrabold transition",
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

      {/* Input Pencarian (Debounce 250ms + IME Safe) */}
      <div className="relative">
        <MagnifyingGlass
          size={18}
          weight="bold"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          autoFocus={compact}
          value={rawInput}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            isComposingRef.current = false;
            setRawInput(e.currentTarget.value);
            setDebouncedQuery(e.currentTarget.value.trim());
          }}
          onChange={(e) => {
            setRawInput(e.target.value);
          }}
          placeholder={`Cari aksara ${lang.name.replace("Bahasa ", "")}, romanisasi, Batchim, atau arti Indonesia...`}
          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 outline-none transition focus:border-[#2563EB] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      {/* Filter Tab */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              audioService.playPop();
              setActiveTab(tab.id);
            }}
            className={cn(
              "min-h-[36px] rounded-xl border-2 px-3 py-1 text-xs font-extrabold transition",
              activeTab === tab.id
                ? "border-[#2563EB] bg-[#2563EB] text-white"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {authNotice && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-bold text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
          <span>{authNotice}</span>
          <Link href="/register" prefetch={true} onClick={onNavigate}>
            <Button3D variant="blue" size="xs">
              Daftar Gratis
            </Button3D>
          </Link>
        </div>
      )}

      {/* Daftar Hasil */}
      {isLoading && !data ? (
        <div className="grid gap-3 md:grid-cols-2">
          <Skeleton className="h-36 w-full rounded-2xl" />
          <Skeleton className="h-36 w-full rounded-2xl" />
        </div>
      ) : vocabList.length === 0 && grammarList.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center text-sm font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          {activeTab === "bookmarks"
            ? data?.isGuest
              ? "Masuk atau buat akun gratis untuk melihat daftar Bookmark kamu."
              : "Belum ada item yang di-bookmark pada bahasa ini."
            : `Tidak ada hasil yang cocok untuk "${debouncedQuery}".`}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Hasil Kosakata */}
          {vocabList.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Kosakata ({vocabList.length})
              </div>
              <div className={cn("grid gap-3", !compact && "md:grid-cols-2")}>
                {vocabList.map((item) => {
                  const bmKey = `FLASHCARD:${item.id}`;
                  const isBookmarked =
                    bmKey in optimisticBookmarks
                      ? optimisticBookmarks[bmKey]
                      : item.isBookmarked;
                  const inSrs =
                    item.id in optimisticSrs ? optimisticSrs[item.id] : item.inSrs;
                  const cleanNote = stripThemeTag(item.pronunciationNote);

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_3px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span
                              className={cn(
                                "inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold",
                                lang.softBadgeClass
                              )}
                            >
                              {item.levelCode.replace(/_/g, " ")}
                            </span>
                            <div
                              className={cn(
                                "mt-1.5 text-2xl font-black text-slate-900 dark:text-white",
                                lang.fontClass
                              )}
                            >
                              {item.front}
                            </div>
                            {item.reading && (
                              <div className="font-mono text-xs font-semibold text-slate-500">
                                {item.reading}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Putar suara ${item.front}`}
                              onClick={() =>
                                audioService.speakLanguage(item.front, lang.code, 0.95)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 transition hover:bg-sky-200 dark:bg-sky-950/60 dark:text-sky-300"
                            >
                              <SpeakerHigh size={17} weight="fill" />
                            </button>
                            <button
                              type="button"
                              aria-label={isBookmarked ? "Hapus bookmark" : "Simpan bookmark"}
                              onClick={() =>
                                handleToggleBookmark("FLASHCARD", item.id, isBookmarked)
                              }
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-xl border-2 transition",
                                isBookmarked
                                  ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50"
                                  : "border-slate-200 bg-white text-slate-400 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-800"
                              )}
                            >
                              <BookmarkSimple
                                size={17}
                                weight={isBookmarked ? "fill" : "bold"}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                          {item.meaning}
                        </div>

                        {cleanNote && (
                          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900">
                            🔊 {cleanNote}
                          </div>
                        )}

                        {item.exampleSentence && (
                          <div className="mt-2 border-t border-slate-100 pt-2 text-xs dark:border-slate-800">
                            <div className={cn("font-bold text-slate-800 dark:text-slate-100", lang.fontClass)}>
                              {item.exampleSentence}
                            </div>
                            {item.exampleMeaning && (
                              <div className="text-slate-500 dark:text-slate-400">
                                {item.exampleMeaning}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-1">
                        {inSrs ? (
                          <div className="flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                            <CheckCircle size={15} weight="fill" /> Sudah di SRS
                          </div>
                        ) : (
                          <Button3D
                            variant="white"
                            size="xs"
                            fullWidth
                            disabled={addingSrsId === item.id}
                            onClick={() => handleAddToSrs(item.id)}
                          >
                            <PlusCircle size={15} weight="bold" />
                            {addingSrsId === item.id ? "Menyimpan..." : "+ Simpan ke SRS"}
                          </Button3D>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Hasil Tata Bahasa */}
          {grammarList.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Pola Tata Bahasa ({grammarList.length})
              </div>
              <div className="grid gap-3">
                {grammarList.map((gp) => {
                  const bmKey = `GRAMMAR:${gp.id}`;
                  const isBookmarked =
                    bmKey in optimisticBookmarks
                      ? optimisticBookmarks[bmKey]
                      : gp.isBookmarked;

                  return (
                    <div
                      key={gp.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_3px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold",
                              lang.softBadgeClass
                            )}
                          >
                            {gp.levelCode.replace(/_/g, " ")}
                          </span>
                          <span
                            className={cn(
                              "rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-black text-[#2563EB] dark:bg-slate-800 dark:text-sky-400",
                              lang.fontClass
                            )}
                          >
                            {gp.pattern}
                          </span>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">
                          {gp.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {gp.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          aria-label={isBookmarked ? "Hapus bookmark" : "Simpan bookmark"}
                          onClick={() =>
                            handleToggleBookmark("GRAMMAR", gp.id, isBookmarked)
                          }
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-xl border-2 transition",
                            isBookmarked
                              ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50"
                              : "border-slate-200 bg-white text-slate-400 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-800"
                          )}
                        >
                          <BookmarkSimple
                            size={17}
                            weight={isBookmarked ? "fill" : "bold"}
                          />
                        </button>
                        <Link
                          href={`/grammar/${gp.id}`}
                          prefetch={true}
                          onClick={onNavigate}
                        >
                          <Button3D variant="blue" size="xs">
                            <BookOpenText size={14} weight="bold" /> Detail{" "}
                            <ArrowRight size={13} weight="bold" />
                          </Button3D>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

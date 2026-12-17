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
  Plus,
  PlusCircle,
  SpeakerHigh,
  Trash,
} from "@phosphor-icons/react";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { Skeleton } from "@/components/ui/Skeleton";
import { VocabMetaBadges } from "@/components/vocab/VocabMetaBadges";
import { CustomVocabModal } from "@/components/vocab/CustomVocabModal";
import { audioService } from "@/lib/audio-service";
import { getLearningPreferences } from "@/lib/preferences-store";
import {
  DICTIONARY_SEARCH_PLACEHOLDERS,
  extractTopicAndNote,
} from "@/lib/vocab-meta";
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
  topic?: string | null;
  pos?: string | null;
  metaJson?: unknown;
  isCustom?: boolean;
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
  totalVocab: number;
  totalGrammar: number;
  hasMoreVocab: boolean;
  offset: number;
  limit: number;
  vocab: DictVocabItem[];
  grammar: DictGrammarItem[];
}

type FilterTab = "all" | "vocab" | "grammar" | "bookmarks" | "custom";

const PAGE_SIZE = 30;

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

  // Pagination state untuk memuat lebih banyak kosakata per bahasa (lazy-load)
  const [extraVocab, setExtraVocab] = useState<DictVocabItem[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMoreOverride, setHasMoreOverride] = useState<boolean | null>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  // Optimistic local overrides
  const [optimisticBookmarks, setOptimisticBookmarks] = useState<Record<string, boolean>>({});
  const [optimisticSrs, setOptimisticSrs] = useState<Record<string, boolean>>({});
  const [addingSrsId, setAddingSrsId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedLang(initialLang);
  }, [initialLang]);

  // Reset pagination ketika bahasa, tab, atau query berubah
  useEffect(() => {
    setExtraVocab([]);
    setHasMoreOverride(null);
  }, [selectedLang, activeTab, debouncedQuery]);

  // Debounce 250ms sambil menghormati IME composition (Hangul/Kana/Pinyin)
  useEffect(() => {
    if (isComposingRef.current) return;
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawInput.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [rawInput]);

  // placeholderData: undefined mencegah daftar kata bahasa lama muncul sesaat saat pindah tab bahasa
  const { data, isLoading, isFetching } = useQuery<DictSearchPayload>({
    queryKey: ["dictionary", selectedLang, activeTab, debouncedQuery],
    placeholderData: undefined,
    queryFn: async () => {
      const qs = new URLSearchParams({
        lang: selectedLang,
        type: activeTab,
        limit: String(compact ? 24 : PAGE_SIZE),
        offset: "0",
      });
      if (debouncedQuery) qs.set("q", debouncedQuery);
      const res = await fetch(`/api/dictionary/search?${qs.toString()}`);
      const json = await res.json();
      return json.data;
    },
  });

  const lang = getLanguageConfig(selectedLang);
  const isSwitchingLang =
    isLoading || (isFetching && data?.languageCode !== selectedLang);

  const vocabList = React.useMemo(() => {
    if (!data || data.languageCode !== selectedLang) return [];
    const seen = new Set<string>();
    const combined: DictVocabItem[] = [];
    for (const item of [...data.vocab, ...extraVocab]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [data, extraVocab, selectedLang]);

  const grammarList =
    data && data.languageCode === selectedLang ? data.grammar : [];
  const totalVocab = data?.totalVocab ?? vocabList.length;
  const totalGrammar = data?.totalGrammar ?? grammarList.length;
  const hasMoreVocab =
    hasMoreOverride !== null
      ? hasMoreOverride
      : Boolean(data?.hasMoreVocab && vocabList.length < totalVocab);

  const handleLoadMore = async () => {
    if (loadingMore || !hasMoreVocab) return;
    setLoadingMore(true);
    try {
      const qs = new URLSearchParams({
        lang: selectedLang,
        type: activeTab,
        limit: String(PAGE_SIZE),
        offset: String(vocabList.length),
      });
      if (debouncedQuery) qs.set("q", debouncedQuery);
      const res = await fetch(`/api/dictionary/search?${qs.toString()}`);
      const json = await res.json();
      if (res.ok && json.success && json.data) {
        const nextItems: DictVocabItem[] = json.data.vocab ?? [];
        setExtraVocab((prev) => [...prev, ...nextItems]);
        setHasMoreOverride(Boolean(json.data.hasMoreVocab));
      }
    } finally {
      setLoadingMore(false);
    }
  };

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

  const handleDeleteCustom = async (flashcardId: string) => {
    setDeletingId(flashcardId);
    try {
      const res = await fetch(`/api/custom-vocab?id=${encodeURIComponent(flashcardId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        audioService.playPop();
        setExtraVocab((prev) => prev.filter((item) => item.id !== flashcardId));
        queryClient.invalidateQueries({ queryKey: ["dictionary"] });
        queryClient.invalidateQueries({ queryKey: ["flashcards"] });
        queryClient.invalidateQueries({ queryKey: ["srs-due"] });
      }
    } finally {
      setDeletingId(null);
    }
  };

  const tabs: Array<{ id: FilterTab; label: string }> = [
    { id: "all", label: "Semua" },
    { id: "vocab", label: "Kosakata" },
    { id: "grammar", label: "Tata Bahasa" },
    { id: "bookmarks", label: "Bookmark Saya" },
    { id: "custom", label: "Kosakata Pribadi" },
  ];

  const searchPlaceholder = DICTIONARY_SEARCH_PLACEHOLDERS[lang.code];

  return (
    <div className="space-y-4">
      {/* Pilih Bahasa + Tombol Tambah Kosakata Pribadi */}
      <div className="flex flex-wrap items-center justify-between gap-2">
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

        {!compact && (
          <Button3D
            variant="blue"
            size="xs"
            onClick={() => {
              audioService.playPop();
              setCustomModalOpen(true);
            }}
          >
            <Plus size={14} weight="bold" /> Tambah Kosakata Pribadi
          </Button3D>
        )}
      </div>

      {/* Input Pencarian (Debounce 250ms + IME Safe + Placeholder Dinamis per Bahasa) */}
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
          placeholder={searchPlaceholder}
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

      {/* Daftar Hasil — Skeleton saat memuat / ganti tab bahasa */}
      {isSwitchingLang ? (
        <div className={cn("grid gap-3", !compact && "md:grid-cols-2")}>
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      ) : vocabList.length === 0 && grammarList.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center text-sm font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          {activeTab === "bookmarks"
            ? data?.isGuest
              ? "Masuk atau buat akun gratis untuk melihat daftar Bookmark kamu."
              : "Belum ada item yang di-bookmark pada bahasa ini."
            : activeTab === "custom"
            ? data?.isGuest
              ? "Daftar akun gratis untuk membuat dan menyimpan kosakata pribadimu ke antrean SRS."
              : "Belum ada kosakata pribadi pada bahasa ini. Klik tombol \"Tambah Kosakata Pribadi\" untuk membuat kartu pertamamu."
            : `Tidak ada hasil yang cocok untuk "${debouncedQuery}".`}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Hasil Kosakata */}
          {vocabList.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                <span>
                  Kosakata (Menampilkan {vocabList.length} dari {totalVocab})
                </span>
                <span className="font-mono text-[11px] normal-case text-slate-500">
                  Sinkron penuh dengan Dek Flashcard {lang.name.replace("Bahasa ", "")}
                </span>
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
                  const { theme, cleanNote } = extractTopicAndNote(
                    item.topic,
                    item.pronunciationNote
                  );

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_3px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={cn(
                                  "inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-extrabold",
                                  item.isCustom
                                    ? "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-300"
                                    : lang.softBadgeClass
                                )}
                              >
                                {item.isCustom
                                  ? "KOSAKATA SAYA"
                                  : item.levelCode.replace(/_/g, " ")}
                              </span>
                              {theme && (
                                <span className="inline-block rounded-full border border-indigo-200/90 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
                                  {theme}
                                </span>
                              )}
                            </div>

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
                                audioService.speakLanguage(
                                  item.front,
                                  lang.speechLang,
                                  getLearningPreferences().defaultSpeechRate
                                )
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
                            {item.isCustom && (
                              <button
                                type="button"
                                aria-label="Hapus kosakata pribadi"
                                disabled={deletingId === item.id}
                                onClick={() => handleDeleteCustom(item.id)}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                              >
                                <Trash size={16} weight="bold" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                          {item.meaning}
                        </div>

                        <VocabMetaBadges
                          languageCode={item.languageCode}
                          pos={item.pos}
                          metaJson={item.metaJson}
                          compact
                        />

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
                        {data?.isGuest ? (
                          <Link href="/register" prefetch={true} onClick={onNavigate}>
                            <Button3D variant="white" size="xs" fullWidth>
                              Daftar Gratis untuk Simpan ke SRS
                            </Button3D>
                          </Link>
                        ) : inSrs ? (
                          <div className="flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                            <CheckCircle size={15} weight="fill" /> Aktif di Dek SRS Harian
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
                            {addingSrsId === item.id ? "Menyimpan..." : "Tambahkan ke Dek SRS"}
                          </Button3D>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {hasMoreVocab && (
                <div className="flex justify-center pt-2">
                  <Button3D
                    variant="white"
                    size="sm"
                    disabled={loadingMore}
                    onClick={handleLoadMore}
                  >
                    {loadingMore
                      ? "Memuat kosakata..."
                      : `Muat Lebih Banyak (${totalVocab - vocabList.length} tersisa)`}
                  </Button3D>
                </div>
              )}
            </div>
          )}

          {/* Hasil Tata Bahasa */}
          {grammarList.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Pola Tata Bahasa ({grammarList.length}
                {totalGrammar > grammarList.length ? ` dari ${totalGrammar}` : ""})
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

      <CustomVocabModal
        open={customModalOpen}
        onOpenChange={setCustomModalOpen}
        defaultLangCode={selectedLang}
        isGuest={Boolean(data?.isGuest)}
      />
    </div>
  );
}

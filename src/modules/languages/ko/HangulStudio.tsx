"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle,
  Eraser,
  FloppyDisk,
  SpeakerHigh,
  Gauge,
} from "@phosphor-icons/react";
import {
  BATCHIM_RULES,
  CHOSEONG,
  JONGSEONG_COMMON,
  JUNGSEONG,
  composeHangul,
} from "@/modules/languages/ko/hangul";
import { speakText } from "@/lib/speech";
import { triggerHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Sheet, SheetContent } from "@/components/ui/Sheet";
import { Button3D } from "@/components/ui/Button3D";

export interface JamoItem {
  id: string;
  glyph: string;
  name: string;
  romanization: string;
  ipa?: string | null;
  pronunciationTip: string;
  strokeOrderJson?: { count?: number } | null;
  practiceCount?: number;
  masteryScore?: number;
  category:
    | "CONSONANT_BASIC"
    | "CONSONANT_DOUBLE"
    | "VOWEL_BASIC"
    | "VOWEL_COMPOUND";
}

const CATEGORY_META: Record<
  JamoItem["category"],
  { title: string; badge: string; cardBorder: string }
> = {
  CONSONANT_BASIC: {
    title: "14 Konsonan Dasar (Jaeum)",
    badge: "bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-300",
    cardBorder: "border-sky-200 hover:border-sky-400 dark:border-sky-900/70",
  },
  CONSONANT_DOUBLE: {
    title: "5 Konsonan Ganda (Ssang-jaeum)",
    badge: "bg-blue-100 text-blue-900 dark:bg-blue-900/60 dark:text-blue-200",
    cardBorder: "border-blue-300 hover:border-blue-500 dark:border-blue-800",
  },
  VOWEL_BASIC: {
    title: "10 Vokal Dasar (Moeum)",
    badge: "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300",
    cardBorder: "border-rose-200 hover:border-rose-400 dark:border-rose-900/70",
  },
  VOWEL_COMPOUND: {
    title: "11 Vokal Gabungan (Bokhap-moeum)",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300",
    cardBorder: "border-amber-200 hover:border-amber-400 dark:border-amber-900/70",
  },
};

function HangulTracingPad({
  glyph,
  onStrokeComplete,
}: {
  glyph: string;
  onStrokeComplete?: (strokeCount: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [strokeCount, setStrokeCount] = useState(0);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  useEffect(() => {
    clearCanvas();
  }, [glyph]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = "#0284C7";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    setStrokeCount((prev) => {
      const next = prev + 1;
      onStrokeComplete?.(next);
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-56 w-56 overflow-hidden rounded-2xl border-2 border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        {/* Garis bantu kuadran */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-full w-px border-l border-dashed border-slate-200 dark:border-slate-700" />
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-px w-full border-t border-dashed border-slate-200 dark:border-slate-700" />
        </div>
        {/* Panduan huruf transparan */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-korean text-[130px] leading-none text-slate-200 dark:text-slate-700"
        >
          {glyph}
        </span>
        <canvas
          ref={canvasRef}
          width={224}
          height={224}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 h-full w-full cursor-crosshair touch-none"
        />
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Goresan: {strokeCount}
        </span>
        <button
          type="button"
          onClick={clearCanvas}
          className="flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 border-b-4 border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition active:translate-y-[2px] active:border-b-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        >
          <Eraser size={15} weight="bold" />
          Hapus
        </button>
      </div>
    </div>
  );
}

export default function HangulStudio({
  jamoList,
  initialTab = "jamo",
  onProgressSaved,
}: {
  jamoList: JamoItem[];
  initialTab?: "jamo" | "builder" | "batchim";
  onProgressSaved?: (characterId: string, masteryScore: number) => void;
}) {
  const [selectedJamo, setSelectedJamo] = useState<JamoItem | null>(
    jamoList[0] ?? null
  );
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const [drawnStrokes, setDrawnStrokes] = useState(0);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  // State Syllable Block Builder
  const [choIdx, setChoIdx] = useState(18); // ㅎ
  const [jungIdx, setJungIdx] = useState(0); // ㅏ
  const [jongOptionIdx, setJongOptionIdx] = useState(2); // ㄴ (index Unicode = 4)

  // State Kuis Batchim per kartu
  const [batchimAnswers, setBatchimAnswers] = useState<Record<string, number>>({});

  const selectedJong = JONGSEONG_COMMON[jongOptionIdx];
  const composedChar = composeHangul(choIdx, jungIdx, selectedJong.index);
  const composedRom = `${CHOSEONG[choIdx].rom}${JUNGSEONG[jungIdx].rom}${selectedJong.rom}`;
  const audioRate = slowMode ? 0.75 : 1.0;

  const groupedJamo: Array<{
    category: JamoItem["category"];
    items: JamoItem[];
  }> = (
    [
      "CONSONANT_BASIC",
      "CONSONANT_DOUBLE",
      "VOWEL_BASIC",
      "VOWEL_COMPOUND",
    ] as const
  )
    .map((cat) => ({
      category: cat,
      items: jamoList.filter((j) => j.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const handleSaveTracing = async (jamo: JamoItem) => {
    setSavingId(jamo.id);
    setSavedFeedback(null);
    try {
      const res = await fetch("/api/scripts/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: jamo.id,
          strokeCount: Math.max(1, drawnStrokes),
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        triggerSuccessHaptic();
        const mastery = json.data?.progress?.masteryScore ?? 25;
        onProgressSaved?.(jamo.id, mastery);
        setSavedFeedback(`Progres menulis ${jamo.glyph} tersimpan! (+5 XP)`);
      }
    } finally {
      setSavingId(null);
    }
  };

  const renderTracingPanel = (jamo: JamoItem) => {
    const expectedStrokes = jamo.strokeOrderJson?.count ?? 1;
    return (
      <div className="flex flex-col items-center text-center">
        <div className="text-sm font-extrabold text-sky-700 dark:text-sky-400">
          {jamo.name}
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs font-mono text-slate-500">
          <span>Romanisasi: {jamo.romanization}</span>
          {jamo.ipa && <span>• IPA /{jamo.ipa}/</span>}
        </div>
        <span className="mt-1.5 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-900/60 dark:text-sky-300">
          Panduan: {expectedStrokes} goresan utama
        </span>
        <p className="my-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {jamo.pronunciationTip}
        </p>

        <HangulTracingPad
          glyph={jamo.glyph}
          onStrokeComplete={(c) => setDrawnStrokes(c)}
        />

        {savedFeedback && (
          <div className="mt-3 w-full rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            {savedFeedback}
          </div>
        )}

        <div className="mt-4 flex w-full flex-col gap-2">
          <Button3D
            fullWidth
            size="sm"
            onClick={() =>
              speakText(jamo.glyph, { lang: "ko-KR", rate: audioRate })
            }
          >
            <SpeakerHigh size={18} weight="fill" />
            Putar Pelafalan (ko-KR)
          </Button3D>
          <Button3D
            variant="success"
            fullWidth
            size="sm"
            disabled={savingId === jamo.id}
            onClick={() => handleSaveTracing(jamo)}
          >
            <FloppyDisk size={18} weight="bold" />
            {savingId === jamo.id ? "Menyimpan..." : "Simpan Progres Latihan (+5 XP)"}
          </Button3D>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white md:text-3xl">
            Hangul Studio 🇰🇷
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Kuasai 40 Jamo dengan kanvas tracing, rakit suku kata Hangul, dan
            latih aturan bunyi Batchim.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            triggerHaptic(10);
            setSlowMode((prev) => !prev);
          }}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-b-4 px-3.5 py-2 text-xs font-bold transition active:translate-y-[2px] active:border-b-2 ${
            slowMode
              ? "border-sky-700 bg-sky-600 text-white"
              : "border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          }`}
        >
          <Gauge size={16} weight="bold" />
          <span>Audio: {slowMode ? "0.75x (Lambat)" : "1.0x (Normal)"}</span>
        </button>
      </div>

      {/* Radix Tabs */}
      <Tabs defaultValue={initialTab}>
        <TabsList>
          <TabsTrigger value="jamo">40 Jamo & Tracing</TabsTrigger>
          <TabsTrigger value="builder">Perakit Suku Kata</TabsTrigger>
          <TabsTrigger value="batchim">Lab Batchim</TabsTrigger>
        </TabsList>

        {/* TAB 1: Peta Jamo + Tracing Pad */}
        <TabsContent value="jamo">
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
            <div className="space-y-5">
              {groupedJamo.map((group) => {
                const meta = CATEGORY_META[group.category];
                return (
                  <div key={group.category} className="space-y-2.5">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${meta.badge}`}
                    >
                      {meta.title}
                    </span>
                    <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
                      {group.items.map((item) => {
                        const isSelected = selectedJamo?.id === item.id;
                        const practiced = (item.practiceCount ?? 0) > 0;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              triggerHaptic(10);
                              setSelectedJamo(item);
                              setDrawnStrokes(0);
                              setSavedFeedback(null);
                              speakText(item.glyph, {
                                lang: "ko-KR",
                                rate: audioRate,
                              });
                              if (
                                typeof window !== "undefined" &&
                                window.innerWidth < 1024
                              ) {
                                setMobileSheetOpen(true);
                              }
                            }}
                            className={`relative flex min-h-[76px] flex-col items-center justify-center rounded-2xl border-2 border-b-4 p-2.5 transition active:translate-y-[2px] active:border-b-2 ${
                              isSelected
                                ? "border-sky-600 bg-sky-50 dark:border-sky-400 dark:bg-sky-950/60"
                                : `bg-[var(--bg-surface)] ${meta.cardBorder}`
                            }`}
                          >
                            {practiced && (
                              <CheckCircle
                                size={15}
                                weight="fill"
                                className="absolute right-1.5 top-1.5 text-emerald-500"
                              />
                            )}
                            <span className="font-korean text-2xl font-bold text-slate-900 dark:text-white">
                              {item.glyph}
                            </span>
                            <span className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {item.romanization}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Panel Tracing Desktop */}
            {selectedJamo && (
              <div className="hidden h-fit sticky top-20 rounded-3xl border-2 border-slate-200 bg-[var(--bg-surface)] p-5 shadow-sm dark:border-slate-700 lg:block">
                {renderTracingPanel(selectedJamo)}
              </div>
            )}
          </div>

          {/* Drawer/Sheet Tracing Mobile */}
          <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
            <SheetContent
              side="bottom"
              title={selectedJamo ? `Tracing ${selectedJamo.name}` : "Tracing"}
            >
              {selectedJamo && renderTracingPanel(selectedJamo)}
            </SheetContent>
          </Sheet>
        </TabsContent>

        {/* TAB 2: Syllable Block Builder */}
        <TabsContent value="builder">
          <div className="space-y-6 rounded-3xl border-2 border-slate-200 bg-[var(--bg-surface)] p-6 dark:border-slate-700">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-sky-50 py-8 dark:bg-sky-950/40">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold">
                <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-korean text-white">
                  {CHOSEONG[choIdx].glyph}
                </span>
                <span className="text-slate-400">+</span>
                <span className="rounded-lg bg-rose-600 px-2.5 py-1 font-korean text-white">
                  {JUNGSEONG[jungIdx].glyph}
                </span>
                {selectedJong.index > 0 && (
                  <>
                    <span className="text-slate-400">+</span>
                    <span className="rounded-lg bg-amber-500 px-2.5 py-1 font-korean text-white">
                      {selectedJong.glyph}
                    </span>
                  </>
                )}
              </div>
              <div className="font-korean text-[72px] font-bold leading-none text-slate-900 dark:text-white">
                {composedChar}
              </div>
              <div className="mt-3 font-mono text-base font-bold text-sky-700 dark:text-sky-300">
                {composedRom}
              </div>
              <Button3D
                className="mt-4"
                onClick={() =>
                  speakText(composedChar, { lang: "ko-KR", rate: audioRate })
                }
              >
                <SpeakerHigh size={18} weight="fill" />
                Dengarkan Suku Kata
              </Button3D>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  1. Konsonan Awal (Choseong)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CHOSEONG.map((c, idx) => (
                    <button
                      key={c.glyph}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        setChoIdx(idx);
                        speakText(
                          composeHangul(idx, jungIdx, selectedJong.index),
                          { lang: "ko-KR", rate: audioRate }
                        );
                      }}
                      className={`h-11 w-11 rounded-xl border-2 font-korean text-lg font-bold transition ${
                        choIdx === idx
                          ? "border-sky-600 bg-sky-600 text-white"
                          : "border-slate-200 bg-white text-slate-800 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      }`}
                    >
                      {c.glyph}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  2. Vokal Tengah (Jungseong)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {JUNGSEONG.map((v, idx) => (
                    <button
                      key={v.glyph}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        setJungIdx(idx);
                        speakText(
                          composeHangul(choIdx, idx, selectedJong.index),
                          { lang: "ko-KR", rate: audioRate }
                        );
                      }}
                      className={`h-11 w-11 rounded-xl border-2 font-korean text-lg font-bold transition ${
                        jungIdx === idx
                          ? "border-rose-600 bg-rose-600 text-white"
                          : "border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      }`}
                    >
                      {v.glyph}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  3. Konsonan Akhir / Batchim (Jongseong - Opsional)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {JONGSEONG_COMMON.map((j, idx) => (
                    <button
                      key={j.glyph}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        setJongOptionIdx(idx);
                        speakText(
                          composeHangul(choIdx, jungIdx, j.index),
                          { lang: "ko-KR", rate: audioRate }
                        );
                      }}
                      className={`min-h-[44px] min-w-[44px] rounded-xl border-2 px-3 py-2 font-korean text-sm font-bold transition ${
                        jongOptionIdx === idx
                          ? "border-amber-600 bg-amber-500 text-white"
                          : "border-slate-200 bg-white text-slate-800 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      }`}
                    >
                      {j.glyph}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: Lab Bunyi Batchim + Kuis Tebak Pelafalan Cepat */}
        <TabsContent value="batchim">
          <div className="grid gap-4 md:grid-cols-2">
            {BATCHIM_RULES.map((item) => {
              const selectedOpt = batchimAnswers[item.id];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = selectedOpt === item.quizCorrectIndex;

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-[var(--bg-surface)] p-5 dark:border-slate-700"
                >
                  <div>
                    <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-extrabold text-sky-800 dark:bg-sky-900/60 dark:text-sky-300">
                      {item.rule}
                    </span>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-korean text-3xl font-bold text-slate-900 dark:text-white">
                        {item.written}
                      </span>
                      <span className="text-slate-400">→</span>
                      <span className="font-korean text-xl font-bold text-rose-600 dark:text-rose-400">
                        [{item.spoken}]
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.romanization} • {item.meaning}
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
                      {item.explanation}
                    </p>

                    <div className="mt-3 flex gap-2">
                      <Button3D
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          speakText(item.written, { lang: "ko-KR", rate: 1.0 })
                        }
                      >
                        <SpeakerHigh size={16} weight="fill" /> Normal (1.0x)
                      </Button3D>
                      <Button3D
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          speakText(item.written, { lang: "ko-KR", rate: 0.72 })
                        }
                      >
                        <Gauge size={16} weight="bold" /> Lambat (0.75x)
                      </Button3D>
                    </div>
                  </div>

                  {/* Kuis Tebak Pelafalan Cepat */}
                  <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                    <p className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                      Kuis Cepat: {item.quizQuestion}
                    </p>
                    <div className="mt-2 flex flex-col gap-1.5">
                      {item.quizOptions.map((opt, idx) => {
                        const chosen = selectedOpt === idx;
                        const correctOpt = idx === item.quizCorrectIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              triggerHaptic(10);
                              setBatchimAnswers((prev) => ({
                                ...prev,
                                [item.id]: idx,
                              }));
                            }}
                            className={`min-h-[40px] rounded-xl border-2 px-3 py-1.5 text-left text-xs font-bold transition ${
                              isAnswered && correctOpt
                                ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                : chosen && !correctOpt
                                ? "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                                : "border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <p
                        className={`mt-2 text-xs font-bold ${
                          isCorrect
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {isCorrect
                          ? "Tepat sekali! Kamu sudah peka terhadap aturan Batchim."
                          : `Belum tepat — pelafalan aktualnya [${item.spoken}].`}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

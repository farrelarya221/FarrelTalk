"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { Eraser, Microphone, SpeakerHigh, StopCircle } from "@phosphor-icons/react";
import type { ExerciseType } from "@prisma/client";
import { getLanguageConfig } from "@/modules/languages/registry";
import {
  speakText,
  startSpeechRecognition,
  type SpeechRecognitionHandle,
} from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { triggerHaptic } from "@/lib/haptics";
import { VoiceVisualizer } from "@/components/ui/VoiceVisualizer";
import { Button3D } from "@/components/ui/Button3D";
import { cn } from "@/lib/cn";

export interface ClientExercise {
  id: string;
  type: ExerciseType;
  order?: number;
  promptJson: {
    question: string;
    subtitle?: string;
    targetText?: string;
    romanization?: string;
    hint?: string;
  };
  optionsJson?: unknown;
  audioUrl?: string | null;
}

export interface ExerciseUserDraft {
  selectedOptionId?: string;
  textAnswer?: string;
  orderedTokens?: string[];
  orderedTokenKeys?: string[];
  spokenTranscript?: string;
  tracingStrokeCount?: number;
}

interface OptionItem {
  id: string;
  label: string;
  sublabel?: string;
}

function parseOptions(raw: unknown): OptionItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, idx) => {
      if (typeof item === "string") {
        return { id: String(idx), label: item };
      }
      if (
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        "label" in item
      ) {
        const obj = item as { id: string; label: string; sublabel?: string };
        return {
          id: String(obj.id),
          label: String(obj.label),
          sublabel: obj.sublabel,
        };
      }
      return null;
    })
    .filter((x): x is OptionItem => x !== null);
}

function ExerciseTracingPad({
  glyph,
  fontClass,
  disabled,
  onStrokeChange,
}: {
  glyph: string;
  fontClass: string;
  disabled: boolean;
  onStrokeChange: (count: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [count, setCount] = useState(0);

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    setCount(0);
    onStrokeChange(0);
  };

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glyph]);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-60 w-60 overflow-hidden rounded-3xl border-2 border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-full w-px border-l border-dashed border-slate-200 dark:border-slate-700" />
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-px w-full border-t border-dashed border-slate-200 dark:border-slate-700" />
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[140px] leading-none text-slate-200 dark:text-slate-700",
            fontClass
          )}
        >
          {glyph}
        </span>
        <canvas
          ref={canvasRef}
          width={240}
          height={240}
          onPointerDown={(e) => {
            if (disabled) return;
            canvasRef.current?.setPointerCapture(e.pointerId);
            const ctx = canvasRef.current?.getContext("2d");
            if (!ctx) return;
            const { x, y } = getPt(e);
            drawingRef.current = true;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.strokeStyle = "#3B82F6";
            ctx.lineWidth = 10;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || disabled) return;
            const ctx = canvasRef.current?.getContext("2d");
            if (!ctx) return;
            const { x, y } = getPt(e);
            ctx.lineTo(x, y);
            ctx.stroke();
          }}
          onPointerUp={() => {
            if (!drawingRef.current) return;
            drawingRef.current = false;
            audioService.playPop();
            setCount((prev) => {
              const next = prev + 1;
              onStrokeChange(next);
              return next;
            });
          }}
          className="relative z-10 h-full w-full cursor-crosshair touch-none"
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Goresan: {count}
        </span>
        <Button3D variant="white" size="sm" disabled={disabled} onClick={clear}>
          <Eraser size={15} weight="bold" /> Hapus Kanvas
        </Button3D>
      </div>
    </div>
  );
}

export function ExerciseRenderer({
  exercise,
  languageCode,
  draft,
  onChangeDraft,
  disabled,
  onImeSafeSubmit,
}: {
  exercise: ClientExercise;
  languageCode: string;
  draft: ExerciseUserDraft;
  onChangeDraft: (next: ExerciseUserDraft) => void;
  disabled: boolean;
  onImeSafeSubmit: () => void;
}) {
  const lang = getLanguageConfig(languageCode);
  const [audioRate, setAudioRate] = useState<1.0 | 0.75>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const micHandleRef = useRef<SpeechRecognitionHandle | null>(null);

  const options = parseOptions(exercise.optionsJson);

  // Buat token bank kata teracak secara deterministik untuk WORD_ORDER + dukungan Framer Motion layoutId
  const bankItems = useMemo(() => {
    if (!Array.isArray(exercise.optionsJson)) return [];
    const raw = exercise.optionsJson.filter(
      (x): x is string => typeof x === "string"
    );
    const items = raw.map((text, idx) => ({
      key: `${exercise.id}-tok-${idx}`,
      text,
    }));
    // Putar urutan sedikit agar pengguna menyusun aktif
    if (items.length > 2) {
      return [...items.slice(1), items[0]];
    }
    return items;
  }, [exercise.id, exercise.optionsJson]);

  const textToSpeak =
    exercise.promptJson.targetText || exercise.promptJson.question || "";

  const playAudio = () => {
    speakText(textToSpeak, {
      lang: lang.speechLang,
      rate: audioRate,
      audioUrl: exercise.audioUrl,
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  // Keyboard shortcuts: 1-4 for options, Space to replay listening audio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (isInput) return;

      if (
        (exercise.type === "MULTIPLE_CHOICE" ||
          exercise.type === "LISTENING_CHOICE" ||
          (exercise.type === "FILL_BLANK" && options.length > 0)) &&
        ["1", "2", "3", "4"].includes(e.key)
      ) {
        const idx = Number(e.key) - 1;
        const opt = options[idx];
        if (opt) {
          e.preventDefault();
          triggerHaptic(10);
          audioService.playPop();
          onChangeDraft({ ...draft, selectedOptionId: opt.id });
        }
      }

      if (
        e.code === "Space" &&
        (exercise.type === "LISTENING_CHOICE" || exercise.promptJson.targetText)
      ) {
        e.preventDefault();
        playAudio();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id, disabled, draft, audioRate]);

  const handleToggleMic = () => {
    setMicError(null);
    if (isListeningMic) {
      micHandleRef.current?.stop();
      setIsListeningMic(false);
      return;
    }

    const handle = startSpeechRecognition({
      lang: lang.speechLang,
      onStart: () => setIsListeningMic(true),
      onResult: (transcript) => {
        onChangeDraft({ ...draft, spokenTranscript: transcript });
      },
      onError: (err) => {
        setMicError(
          `Mikrofon: ${err}. Anda juga bisa menekan tombol ucapkan mandiri di sebelah kanan.`
        );
        setIsListeningMic(false),
        audioService.playError();
      },
      onEnd: () => setIsListeningMic(false),
    });
    micHandleRef.current = handle;
  };

  const selectedKeys = draft.orderedTokenKeys ?? [];
  const selectedItems = selectedKeys
    .map((k) => bankItems.find((b) => b.key === k))
    .filter((x): x is { key: string; text: string } => Boolean(x));
  const remainingBankItems = bankItems.filter(
    (b) => !selectedKeys.includes(b.key)
  );

  return (
    <div className="space-y-6">
      {/* Soal & Petunjuk */}
      <div className="space-y-2">
        <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-black uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {exercise.type.replace(/_/g, " ")}
        </span>
        <h2 className="text-xl font-black leading-snug text-slate-900 dark:text-white sm:text-2xl">
          {exercise.promptJson.question}
        </h2>
        {exercise.promptJson.subtitle && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {exercise.promptJson.subtitle}
          </p>
        )}
      </div>

      {/* Kartu Target Teks Besar */}
      {exercise.promptJson.targetText &&
        exercise.type !== "LISTENING_CHOICE" &&
        exercise.type !== "SCRIPT_TRACING" && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div
                className={cn(
                  "text-3xl font-black text-slate-900 dark:text-white sm:text-4xl",
                  lang.fontClass
                )}
              >
                {exercise.promptJson.targetText}
              </div>
              {exercise.promptJson.romanization && (
                <div className="mt-1 font-mono text-sm text-slate-500 dark:text-slate-400">
                  {exercise.promptJson.romanization}
                </div>
              )}
            </div>
            <Button3D
              variant="cyan"
              size="sm"
              onClick={playAudio}
              aria-label="Putar pelafalan"
            >
              <SpeakerHigh size={20} weight="fill" />
            </Button3D>
          </div>
        )}

      {/* Voice Visualizer khusus LISTENING_CHOICE */}
      {exercise.type === "LISTENING_CHOICE" && (
        <VoiceVisualizer
          isActive={isPlayingAudio}
          rate={audioRate}
          onToggleRate={() => setAudioRate((r) => (r === 1.0 ? 0.75 : 1.0))}
          onPlay={playAudio}
          playLabel="Putar Audio Soal"
        />
      )}

      {exercise.promptJson.hint && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-bold text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
          💡 Petunjuk: {exercise.promptJson.hint}
        </div>
      )}

      {/* 1. MULTIPLE_CHOICE / LISTENING_CHOICE / FILL_BLANK beropsi */}
      {(exercise.type === "MULTIPLE_CHOICE" ||
        exercise.type === "LISTENING_CHOICE" ||
        (exercise.type === "FILL_BLANK" && options.length > 0)) && (
        <div className="grid gap-3">
          {options.map((opt, idx) => {
            const isSelected = draft.selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={disabled}
                onClick={() => {
                  triggerHaptic(10);
                  audioService.playPop();
                  onChangeDraft({ ...draft, selectedOptionId: opt.id });
                }}
                className={cn(
                  "flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-left transition active:translate-y-1 active:shadow-none disabled:opacity-75",
                  isSelected
                    ? "border-[#3B82F6] bg-blue-50 text-blue-900 shadow-[0_4px_0_0_#1D4ED8] dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-100"
                    : "border-slate-200/90 bg-white text-slate-800 shadow-[0_4px_0_0_#CBD5E1] hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black",
                    isSelected
                      ? "bg-[#3B82F6] text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  {idx + 1}
                </span>
                <span className={cn("text-base font-bold", lang.fontClass)}>
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. WORD_ORDER dengan Framer Motion layoutId */}
      {exercise.type === "WORD_ORDER" && (
        <LayoutGroup id={`word-order-${exercise.id}`}>
          <div className="space-y-5">
            {/* Area Jawaban */}
            <div className="min-h-[88px] rounded-3xl border-2 border-dashed border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/60">
              {selectedItems.length === 0 ? (
                <p className="py-4 text-center text-xs font-bold text-slate-400">
                  Ketuk token kata di bawah untuk menyusun kalimat
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {selectedItems.map((item) => (
                    <motion.button
                      key={item.key}
                      layoutId={item.key}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        triggerHaptic(8);
                        audioService.playCardSlide();
                        const nextKeys = selectedKeys.filter(
                          (k) => k !== item.key
                        );
                        const nextTokens = nextKeys
                          .map((k) => bankItems.find((b) => b.key === k)?.text)
                          .filter((x): x is string => Boolean(x));
                        onChangeDraft({
                          ...draft,
                          orderedTokenKeys: nextKeys,
                          orderedTokens: nextTokens,
                        });
                      }}
                      className={cn(
                        "min-h-[44px] rounded-2xl border-2 border-[#3B82F6] bg-blue-50 px-4 py-2 text-base font-bold text-blue-900 shadow-[0_3px_0_0_#1D4ED8] dark:bg-blue-950/70 dark:text-blue-100",
                        lang.fontClass
                      )}
                    >
                      {item.text}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Bank Token Kata */}
            <div className="flex min-h-[54px] flex-wrap gap-2.5">
              {remainingBankItems.map((item) => (
                <motion.button
                  key={item.key}
                  layoutId={item.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    triggerHaptic(10);
                    audioService.playCardSlide();
                    const nextKeys = [...selectedKeys, item.key];
                    const nextTokens = nextKeys
                      .map((k) => bankItems.find((b) => b.key === k)?.text)
                      .filter((x): x is string => Boolean(x));
                    onChangeDraft({
                      ...draft,
                      orderedTokenKeys: nextKeys,
                      orderedTokens: nextTokens,
                    });
                  }}
                  className={cn(
                    "min-h-[44px] rounded-2xl border-2 border-slate-200 bg-white px-4 py-2 text-base font-bold text-slate-900 shadow-[0_4px_0_0_#CBD5E1] hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white",
                    lang.fontClass
                  )}
                >
                  {item.text}
                </motion.button>
              ))}
            </div>
          </div>
        </LayoutGroup>
      )}

      {/* 3. TYPING / FILL_BLANK dengan Proteksi IME wajib */}
      {(exercise.type === "TYPING" ||
        (exercise.type === "FILL_BLANK" && options.length === 0)) && (
        <div className="space-y-2">
          <input
            type="text"
            disabled={disabled}
            value={draft.textAnswer ?? ""}
            onChange={(e) =>
              onChangeDraft({ ...draft, textAnswer: e.target.value })
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.nativeEvent.isComposing &&
                e.keyCode !== 229
              ) {
                e.preventDefault();
                onImeSafeSubmit();
              }
            }}
            placeholder={
              lang.requiresImeComposition
                ? `Ketik jawaban dalam aksara ${lang.name}...`
                : "Ketik jawaban Anda di sini..."
            }
            className={cn(
              "min-h-[56px] w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-3 text-xl font-bold text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white",
              lang.fontClass
            )}
            autoFocus
          />
          {lang.requiresImeComposition && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Proteksi IME aktif: tekan Enter setelah karakter selesai tersusun agar suku kata tidak terpotong.
            </p>
          )}
        </div>
      )}

      {/* 4. SPEAKING */}
      {exercise.type === "SPEAKING" && (
        <div className="space-y-4 rounded-3xl border-2 border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <VoiceVisualizer isActive={isListeningMic} />

          <div className="flex flex-wrap gap-3">
            <Button3D
              variant={isListeningMic ? "rose" : "cyan"}
              disabled={disabled}
              onClick={handleToggleMic}
            >
              {isListeningMic ? (
                <>
                  <StopCircle size={20} weight="fill" /> Hentikan Rekam
                </>
              ) : (
                <>
                  <Microphone size={20} weight="fill" /> Mulai Bicara ({lang.speechLang})
                </>
              )}
            </Button3D>

            <Button3D
              variant="white"
              disabled={disabled}
              onClick={() => {
                playAudio();
                onChangeDraft({
                  ...draft,
                  spokenTranscript: exercise.promptJson.targetText ?? "",
                });
              }}
            >
              Ucapkan Mandiri
            </Button3D>
          </div>

          {draft.spokenTranscript && (
            <div className="rounded-xl bg-sky-50 px-4 py-3 text-sm font-bold text-sky-900 dark:bg-sky-950/50 dark:text-sky-200">
              Terdengar:{" "}
              <span className={lang.fontClass}>{draft.spokenTranscript}</span>
            </div>
          )}

          {micError && (
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              {micError}
            </p>
          )}
        </div>
      )}

      {/* 5. SCRIPT_TRACING */}
      {exercise.type === "SCRIPT_TRACING" && (
        <ExerciseTracingPad
          glyph={exercise.promptJson.targetText ?? "ㅎ"}
          fontClass={lang.fontClass}
          disabled={disabled}
          onStrokeChange={(strokeCount) =>
            onChangeDraft({ ...draft, tracingStrokeCount: strokeCount })
          }
        />
      )}
    </div>
  );
}

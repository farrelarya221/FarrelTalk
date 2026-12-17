"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle,
  Diamond,
  Eraser,
  Exam,
  FirstAidKit,
  Gift,
  Lightning,
  PenNib,
  Play,
  Sparkle,
  SpeakerHigh,
  Trophy,
} from "@phosphor-icons/react";
import { LANGUAGE_LIST } from "@/modules/languages/registry";
import {
  CHOSEONG,
  JONGSEONG_COMMON,
  JUNGSEONG,
  composeHangul,
} from "@/modules/languages/ko/hangul";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { VoiceVisualizer } from "@/components/ui/VoiceVisualizer";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { MarketingNavbar } from "@/components/layout/MarketingNavbar";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { audioService } from "@/lib/audio-service";
import { speakText } from "@/lib/speech";
import { triggerHaptic, triggerRewardHaptic } from "@/lib/haptics";
import { updateGuestState, useGuestState } from "@/lib/guest-store";
import { cn } from "@/lib/cn";

const INTRO_VOCABS = [
  {
    word: "안녕하세요",
    rom: "an-nyeong-ha-se-yo",
    meaning: "Halo / Apa kabar?",
    lang: "ko-KR",
  },
  {
    word: "감사합니다",
    rom: "[감사함니다] gam-sa-ham-ni-da",
    meaning: "Terima kasih (formal)",
    lang: "ko-KR",
  },
  {
    word: "안전모",
    rom: "an-jeon-mo (EPS-TOPIK)",
    meaning: "Helm pengaman kerja",
    lang: "ko-KR",
  },
];

const MINI_CHO = [0, 2, 6, 11, 18]; // ㄱ, ㄴ, ㅁ, ㅇ, ㅎ
const MINI_JUNG = [0, 4, 8, 13, 20]; // ㅏ, ㅓ, ㅗ, ㅜ, ㅣ
const MINI_JONG = [0, 1, 2, 5, 8]; // Tanpa, ㄱ, ㄴ, ㅁ, ㅇ

function HeroInteractiveShowcaseBento() {
  const guest = useGuestState();
  const [vocabIdx, setVocabIdx] = useState(0);
  const [greetingClaimed, setGreetingClaimed] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioRate, setAudioRate] = useState<1.0 | 0.75>(1.0);
  const [chestOpened, setChestOpened] = useState(false);

  useEffect(() => {
    if (guest.claimedLandingChest) {
      setChestOpened(true);
    }
  }, [guest.claimedLandingChest]);

  const currentVocab = INTRO_VOCABS[vocabIdx];

  const handleOpenChest = () => {
    if (chestOpened) {
      audioService.playCoinJingle();
      return;
    }
    setChestOpened(true);
    audioService.playChestClaim();
    triggerRewardHaptic();
    updateGuestState({
      gems: guest.gems + 15,
      claimedLandingChest: true,
    });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {/* 1. Kartu Pengantar */}
      <button
        type="button"
        onClick={() => {
          audioService.playCardFlip();
          triggerHaptic(10);
          const next = (vocabIdx + 1) % INTRO_VOCABS.length;
          setVocabIdx(next);
          speakText(INTRO_VOCABS[next].word, { lang: "ko-KR" });
        }}
        className="flex flex-col justify-between rounded-2xl border-2 border-slate-200/90 bg-white p-4 text-left shadow-[0_4px_0_0_#E2E8F0] transition hover:border-blue-300 active:translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-lg border border-sky-200/80 bg-sky-50 px-2 py-0.5 text-[10px] font-black uppercase text-sky-700">
            1. Kartu Pengantar
          </span>
          <span className="text-[10px] font-bold text-slate-400">
            Ketuk ganti ({vocabIdx + 1}/3)
          </span>
        </div>
        <div className="my-2.5">
          <div className="font-korean text-2xl font-black text-slate-900 dark:text-white">
            {currentVocab.word}
          </div>
          <div className="font-mono text-[11px] font-semibold text-slate-500">
            {currentVocab.rom}
          </div>
        </div>
        <div className="text-xs font-extrabold text-[#0284C7]">
          {currentVocab.meaning}
        </div>
      </button>

      {/* 2. Sapaan Harian (+20 XP) */}
      <button
        type="button"
        onClick={() => {
          triggerHaptic(10);
          audioService.playCoinJingle();
          speakText("만나서 반갑습니다", { lang: "ko-KR" });
          if (!greetingClaimed) {
            setGreetingClaimed(true);
            updateGuestState({ xpTotal: guest.xpTotal + 20 });
          }
        }}
        className="flex flex-col justify-between rounded-2xl border-2 border-slate-200/90 bg-white p-4 text-left shadow-[0_4px_0_0_#E2E8F0] transition hover:border-amber-300 active:translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-lg border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[10px] font-black uppercase text-amber-800">
            2. Sapaan Harian
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#D97706] px-2 py-0.5 font-mono text-[10px] font-black text-white">
            <Lightning size={11} weight="fill" /> +20 XP
          </span>
        </div>
        <div className="my-2.5">
          <div className="font-korean text-xl font-black text-slate-900 dark:text-white">
            만나서 반갑습니다
          </div>
          <div className="text-xs font-semibold text-slate-500">
            “Senang bertemu dengan Anda”
          </div>
        </div>
        <div className="text-[11px] font-extrabold text-emerald-600">
          {greetingClaimed
            ? "✓ +20 XP Tersimpan & Audio Diputar!"
            : "Ketuk untuk dengar salam & klaim +20 XP"}
        </div>
      </button>

      {/* 3. Unit Awal Aktif (Coba Tanpa Login) */}
      <div className="flex flex-col justify-between rounded-2xl border-2 border-blue-200/90 bg-blue-50/70 p-4 shadow-[0_4px_0_0_#BFDBFE] dark:border-blue-900 dark:bg-blue-950/30 sm:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#3B82F6] px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
              3. Unit Awal Aktif · TOPIK 1
            </span>
            <h3 className="mt-1.5 text-sm font-black text-slate-900 dark:text-white">
              Unit 1: Salam Sopan &amp; Memperkenalkan Nama
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Langsung coba sesi latihan interaktif tanpa perlu daftar akun terlebih dahulu.
            </p>
          </div>
          <Link href="/learn/ko-topik1-u1-salam-perkenalan">
            <Button3D variant="blue" size="sm">
              <Play size={15} weight="fill" /> Coba Pelajaran 1
            </Button3D>
          </Link>
        </div>
      </div>

      {/* 4. Latihan Dengar + VoiceVisualizer */}
      <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900 sm:col-span-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-lg border border-cyan-200/80 bg-cyan-50 px-2.5 py-0.5 text-[10px] font-black uppercase text-cyan-800">
            4. Latihan Dengar Native (ko-KR)
          </span>
          <span className="font-korean text-xs font-bold text-slate-600 dark:text-slate-300">
            “작업장에서는 안전모를 꼭 쓰세요”
          </span>
        </div>
        <VoiceVisualizer
          isActive={isPlayingAudio}
          rate={audioRate}
          onToggleRate={() =>
            setAudioRate((prev) => (prev === 1.0 ? 0.75 : 1.0))
          }
          onPlay={() =>
            speakText("작업장에서는 안전모를 꼭 쓰세요", {
              lang: "ko-KR",
              rate: audioRate,
              onStart: () => setIsPlayingAudio(true),
              onEnd: () => setIsPlayingAudio(false),
            })
          }
          playLabel="Dengar Audio"
          className="p-3"
        />
      </div>

      {/* 5. Peti Hadiah Unit Awal */}
      <button
        type="button"
        onClick={handleOpenChest}
        className={cn(
          "flex items-center justify-between gap-4 rounded-2xl border-2 p-4 text-left transition active:translate-y-0.5 sm:col-span-2",
          chestOpened
            ? "border-emerald-300 bg-emerald-50/90 shadow-[0_4px_0_0_#A7F3D0] dark:border-emerald-800 dark:bg-emerald-950/40"
            : "border-amber-300 bg-amber-50/90 shadow-[0_4px_0_0_#FDE68A] hover:bg-amber-100/80 dark:border-amber-700 dark:bg-amber-950/40"
        )}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm transition-transform",
              chestOpened ? "scale-105 bg-[#059669]" : "bg-[#D97706]"
            )}
          >
            {chestOpened ? (
              <Diamond size={26} weight="fill" />
            ) : (
              <Gift size={26} weight="fill" />
            )}
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
              5. Peti Hadiah Unit Awal
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              {chestOpened
                ? "Peti Terbuka! +15 Gems Tersimpan"
                : "Ketuk untuk Membuka Peti Hadiah Pemula!"}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {chestOpened
                ? `Total Gems sesi kamu sekarang: ${guest.gems} Gems`
                : "Dapatkan +15 Gems awal gratis sebelum memulai pelajaran pertama."}
            </div>
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-black uppercase",
            chestOpened
              ? "bg-emerald-600 text-white"
              : "bg-[#D97706] text-white"
          )}
        >
          {chestOpened ? "Tersimpan" : "Buka Peti"}
        </span>
      </button>
    </div>
  );
}

function DualScriptStudioDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [strokes, setStrokes] = useState(0);

  const [choIdx, setChoIdx] = useState(18); // ㅎ
  const [jungIdx, setJungIdx] = useState(0); // ㅏ
  const [jongOptIdx, setJongOptIdx] = useState(2); // ㄴ
  const jong = JONGSEONG_COMMON[jongOptIdx];
  const composed = composeHangul(choIdx, jungIdx, jong.index);
  const rom = `${CHOSEONG[choIdx].rom}${JUNGSEONG[jungIdx].rom}${jong.rom}`;

  const clearCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    setStrokes(0);
  };

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Kiri: Mini Tracing Hiragana あ */}
      <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlagSvg code="ja" />
            <span className="rounded-full border border-rose-200/90 bg-rose-50 px-2.5 py-0.5 text-xs font-extrabold text-rose-700">
              Kana Studio · Tracing Hiragana
            </span>
          </div>
          <Link
            href="/kana"
            className="text-xs font-extrabold text-rose-600 hover:underline"
          >
            Buka Studio Penuh →
          </Link>
        </div>

        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-full w-px border-l border-dashed border-slate-300 dark:border-slate-700" />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-px w-full border-t border-dashed border-slate-300 dark:border-slate-700" />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-japanese text-[116px] leading-none text-slate-200 dark:text-slate-700"
            >
              あ
            </span>
            <canvas
              ref={canvasRef}
              width={192}
              height={192}
              onPointerDown={(e) => {
                canvasRef.current?.setPointerCapture(e.pointerId);
                const ctx = canvasRef.current?.getContext("2d");
                if (!ctx) return;
                const { x, y } = getPt(e);
                drawingRef.current = true;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.strokeStyle = "#E11D48";
                ctx.lineWidth = 9;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
              }}
              onPointerMove={(e) => {
                if (!drawingRef.current) return;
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
                setStrokes((s) => s + 1);
              }}
              className="relative z-10 h-full w-full cursor-crosshair touch-none"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Coba Tulis Hiragana “あ” (a)
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Gunakan jari atau mouse di atas kanvas untuk melatih 3 urutan goresan dasar huruf Hiragana <strong>あ</strong>.
            </p>
            <div className="font-mono text-xs font-bold text-slate-500">
              Goresan tercatat: {strokes} / 3
            </div>
            <div className="flex flex-wrap gap-2">
              <Button3D
                variant="rose"
                size="sm"
                onClick={() => speakText("あ", { lang: "ja-JP" })}
              >
                <SpeakerHigh size={16} weight="fill" /> Audio (ja-JP)
              </Button3D>
              <Button3D variant="white" size="sm" onClick={clearCanvas}>
                <Eraser size={15} weight="bold" /> Ulangi
              </Button3D>
            </div>
          </div>
        </div>
      </div>

      {/* Kanan: Mini Perakit Suku Kata Hangul (ㅎ + ㅏ + ㄴ = 한) */}
      <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlagSvg code="ko" />
            <span className="rounded-full border border-sky-200/90 bg-sky-50 px-2.5 py-0.5 text-xs font-extrabold text-sky-700">
              Hangul Studio · Syllable Builder
            </span>
          </div>
          <Link
            href="/hangul"
            className="text-xs font-extrabold text-sky-600 hover:underline"
          >
            Buka 40 Jamo →
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-sky-50 px-5 py-4 dark:bg-sky-950/40">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <span className="rounded-md bg-[#0284C7] px-2 py-0.5 font-korean text-white">
                {CHOSEONG[choIdx].glyph}
              </span>
              <span>+</span>
              <span className="rounded-md bg-[#E11D48] px-2 py-0.5 font-korean text-white">
                {JUNGSEONG[jungIdx].glyph}
              </span>
              {jong.index > 0 && (
                <>
                  <span>+</span>
                  <span className="rounded-md bg-[#D97706] px-2 py-0.5 font-korean text-white">
                    {jong.glyph}
                  </span>
                </>
              )}
              <span>=</span>
            </div>
            <div className="mt-1 font-mono text-xs font-extrabold text-sky-700 dark:text-sky-300">
              Bunyi: {rom}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-korean text-5xl font-black text-slate-900 dark:text-white">
              {composed}
            </span>
            <Button3D
              variant="cyan"
              size="sm"
              onClick={() => speakText(composed, { lang: "ko-KR" })}
            >
              <SpeakerHigh size={16} weight="fill" />
            </Button3D>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-sky-700">
              Choseong
            </span>
            <div className="flex gap-1.5">
              {MINI_CHO.map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    audioService.playPop();
                    setChoIdx(idx);
                    speakText(composeHangul(idx, jungIdx, jong.index), {
                      lang: "ko-KR",
                    });
                  }}
                  className={cn(
                    "h-9 w-9 rounded-xl border-2 font-korean text-sm font-bold transition",
                    choIdx === idx
                      ? "border-[#0284C7] bg-[#0284C7] text-white"
                      : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  )}
                >
                  {CHOSEONG[idx].glyph}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-rose-600">
              Jungseong
            </span>
            <div className="flex gap-1.5">
              {MINI_JUNG.map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    audioService.playPop();
                    setJungIdx(idx);
                    speakText(composeHangul(choIdx, idx, jong.index), {
                      lang: "ko-KR",
                    });
                  }}
                  className={cn(
                    "h-9 w-9 rounded-xl border-2 font-korean text-sm font-bold transition",
                    jungIdx === idx
                      ? "border-[#E11D48] bg-[#E11D48] text-white"
                      : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  )}
                >
                  {JUNGSEONG[idx].glyph}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-amber-700">
              Batchim
            </span>
            <div className="flex gap-1.5">
              {MINI_JONG.map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    audioService.playPop();
                    setJongOptIdx(idx);
                    speakText(
                      composeHangul(
                        choIdx,
                        jungIdx,
                        JONGSEONG_COMMON[idx].index
                      ),
                      { lang: "ko-KR" }
                    );
                  }}
                  className={cn(
                    "h-9 min-w-[36px] rounded-xl border-2 px-2 font-korean text-xs font-bold transition",
                    jongOptIdx === idx
                      ? "border-[#D97706] bg-[#D97706] text-white"
                      : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  )}
                >
                  {JONGSEONG_COMMON[idx].glyph === "Tanpa"
                    ? "∅"
                    : JONGSEONG_COMMON[idx].glyph}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingExperience() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950">
      <MarketingNavbar showAnnouncement />

      {/* HERO SECTION INTERAKTIF (2 KOLOM) */}
      <section className="farreltalk-hero-mesh relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-sky-200/90 bg-sky-50 px-3.5 py-1.5 text-xs font-extrabold text-sky-700">
                <Sparkle size={14} weight="fill" className="text-[#0284C7]" />
                <span>100% Gratis Selamanya untuk Semua Level &amp; Sertifikasi</span>
              </div>

              <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-[#0F172A] dark:text-white sm:text-5xl lg:text-[52px]">
                Belajar Bahasa Ramah Pemula,{" "}
                <span className="text-[#3B82F6]">
                  Siap Kerja di Luar Negeri
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Kuasai <strong>6 jalur bahasa internasional</strong> —{" "}
                <strong className="text-slate-900 dark:text-white">
                  Jepang, Inggris US, Jerman, Prancis, Mandarin, dan Bahasa Korea (TOPIK I-II &amp; EPS-TOPIK CBT)
                </strong>{" "}
                dari pengenalan aksara dasar hingga simulasi ujian resmi. Seluruh level terbuka gratis tanpa langganan!
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/learn/ko-topik1-u1-salam-perkenalan" prefetch={true}>
                  <Button3D variant="blue" size="lg">
                    Mulai Belajar Gratis <ArrowRight size={18} weight="bold" />
                  </Button3D>
                </Link>
                <Link href="/curriculum" prefetch={true}>
                  <Button3D variant="white" size="lg">
                    <BookOpen size={18} weight="bold" /> Lihat Kurikulum
                  </Button3D>
                </Link>
              </div>

              <MascotBubble
                compact
                mood="happy"
                message="Coba klik 5 kartu interaktif di samping! Kamu bahkan bisa langsung buka Peti Hadiah +15 Gems sebelum mulai belajar."
              />
            </div>

            <div>
              <HeroInteractiveShowcaseBento />
            </div>
          </div>
        </div>
      </section>

      {/* SHOWCASE JALUR BAHASA (6 KARTU + SVG FLAGS) */}
      <section
        id="bahasa"
        className="border-y-2 border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700">
              6 Jalur Sertifikasi Resmi · Tanpa Gembok Berbayar
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Pilih Jalur Bahasa Impianmu
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Dari level paling dasar hingga ujian sertifikasi tertinggi terbuka 100% gratis untuk semua pembelajar.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LANGUAGE_LIST.map((lang) => (
              <div
                key={lang.code}
                className="flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-[#F8FAFC] p-5 shadow-[0_5px_0_0_#E2E8F0] transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <FlagSvg code={lang.code} className="h-6 w-9" />
                      <div>
                        <h3 className="text-base font-black text-slate-900 dark:text-white">
                          {lang.name}
                        </h3>
                        <span className="text-xs font-bold text-slate-500">
                          {lang.nativeName}
                        </span>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[10px] font-extrabold",
                        lang.softBadgeClass
                      )}
                    >
                      {lang.certName}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(lang.allLevels ?? []).map((lvl) => (
                      <span
                        key={lvl}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <CheckCircle
                          size={11}
                          weight="fill"
                          className="text-[#059669]"
                        />
                        {lvl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-2">
                  <Link
                    href={`/curriculum/${lang.code}`}
                    prefetch={true}
                    onClick={() => updateGuestState({ activeLangCode: lang.code })}
                    className="block"
                  >
                    <Button3D variant="blue" size="sm" fullWidth>
                      Mulai Jalur Ini <ArrowRight size={15} weight="bold" />
                    </Button3D>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO INTERAKTIF STUDIO AKSARA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
            <PenNib size={14} weight="fill" /> Studio Aksara Interaktif
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Rasakan Mudah Belajar Huruf Jepang &amp; Korea
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Coba langsung menulis goresan Hiragana dan merakit blok suku kata Hangul di bawah ini.
          </p>
        </div>

        <DualScriptStudioDemo />
      </section>

      {/* SEKSI FITUR UTAMA */}
      <section
        id="metode"
        className="border-t-2 border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Mesin Belajar Lengkap dari Nol hingga Lulus Ujian
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Seluruh fitur utama terbuka gratis tanpa batasan kuota harian.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Brain,
                title: "SRS Review (SM-2)",
                desc: "Pengingat ulasan kosakata otomatis dengan 4 tombol daya ingat (Ulangi, Sulit, Bagus, Mudah) agar hafalan melekat permanen.",
                badge: "bg-amber-50 text-amber-700 border-amber-200",
              },
              {
                icon: FirstAidKit,
                title: "Mistake Clinic",
                desc: "Soal yang dijawab salah otomatis dikumpulkan dan baru dianggap tuntas setelah dijawab benar 2 kali berturut-turut.",
                badge: "bg-rose-50 text-rose-700 border-rose-200",
              },
              {
                icon: Exam,
                title: "Readiness Exam CBT",
                desc: "Simulasi TOPIK I-II, EPS-TOPIK CBT (50 menit, audio limit 2x), JLPT, CEFR/TOEFL, dan HSK lengkap dengan skor per skill.",
                badge: "bg-blue-50 text-blue-700 border-blue-200",
              },
              {
                icon: Trophy,
                title: "Gamifikasi & Peti Hadiah",
                desc: "Kumpulkan XP, pertahankan Streak Api harian, buka Peti Misi berisi Gems, dan bersaing sehat di Papan Peringkat mingguan.",
                badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-3xl border-2 border-slate-200/90 bg-[#F8FAFC] p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl border",
                      feat.badge
                    )}
                  >
                    <Icon size={24} weight="fill" />
                  </div>
                  <h3 className="mt-4 text-base font-black text-slate-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-2 border-slate-200/80 bg-[#F8FAFC] py-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-4">
          <div className="space-y-2">
            <Link href="/" prefetch={true} className="inline-block">
              <FarrelTalkLogo size="sm" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Belajar Bahasa Ramah Pemula, 100% Gratis Siap Karier Global. Seluruh 6 bahasa &amp; simulasi ujian sertifikasi terbuka selamanya.
            </p>
          </div>

          <div>
            <div className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Kurikulum Bahasa
            </div>
            <ul className="mt-3 space-y-2 text-xs font-bold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/curriculum/ko" className="hover:text-blue-600">
                  Bahasa Korea (TOPIK &amp; EPS-TOPIK)
                </Link>
              </li>
              <li>
                <Link href="/curriculum/ja" className="hover:text-blue-600">
                  Bahasa Jepang (JLPT N5-N1)
                </Link>
              </li>
              <li>
                <Link href="/curriculum/en" className="hover:text-blue-600">
                  Bahasa Inggris US (CEFR &amp; TOEFL)
                </Link>
              </li>
              <li>
                <Link href="/curriculum/zh" className="hover:text-blue-600">
                  Bahasa Mandarin (HSK 1-6)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Studio Aksara
            </div>
            <ul className="mt-3 space-y-2 text-xs font-bold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/hangul" className="hover:text-blue-600">
                  Hangul Studio (40 Jamo &amp; Batchim)
                </Link>
              </li>
              <li>
                <Link href="/kana" className="hover:text-blue-600">
                  Kana Studio (Hiragana &amp; Katakana)
                </Link>
              </li>
              <li>
                <Link href="/pinyin" className="hover:text-blue-600">
                  Pinyin &amp; 4 Nada Mandarin
                </Link>
              </li>
              <li>
                <Link href="/alfabet/de" className="hover:text-blue-600">
                  Fonetik &amp; Umlaut Eropa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Roadmap &amp; Karier
            </div>
            <ul className="mt-3 space-y-2 text-xs font-bold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/roadmap/ko" className="hover:text-blue-600">
                  Rute Belajar EPS-TOPIK Korea
                </Link>
              </li>
              <li>
                <Link href="/roadmap/ja" className="hover:text-blue-600">
                  Rute Belajar Tokutei Ginou Jepang
                </Link>
              </li>
              <li>
                <Link href="/career" className="hover:text-blue-600">
                  Panduan Kerja Luar Negeri
                </Link>
              </li>
              <li>
                <Link href="/exam" className="hover:text-blue-600">
                  Pusat Simulasi Ujian CBT
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

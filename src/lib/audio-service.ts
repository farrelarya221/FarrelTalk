"use client";

import { useEffect, useState } from "react";

export type AudioMode = "all" | "muted";

const STORAGE_KEY = "farreltalk_audio_mode";
const listeners = new Set<(mode: AudioMode) => void>();

let audioCtx: AudioContext | null = null;
let currentMode: AudioMode = "all";

if (typeof window !== "undefined") {
  try {
    const saved =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem("merantalk_audio_mode");
    if (saved === "muted" || saved === "all") {
      currentMode = saved;
    }
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (currentMode === "muted") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.12,
  delay = 0,
  slideToFreq?: number
) {
  if (typeof window === "undefined" || currentMode === "muted") return;
  queueMicrotask(() => {
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideToFreq) {
        osc.frequency.exponentialRampToValueAtTime(slideToFreq, start + duration);
      }
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch {
      // Non-blocking: jangan ganggu interaksi klik jika AudioContext dibatasi browser
    }
  });
}

const LANG_LOCALE_MAP: Record<string, string> = {
  ja: "ja-JP",
  "ja-JP": "ja-JP",
  en: "en-US",
  "en-US": "en-US",
  de: "de-DE",
  "de-DE": "de-DE",
  fr: "fr-FR",
  "fr-FR": "fr-FR",
  zh: "zh-CN",
  "zh-CN": "zh-CN",
  ko: "ko-KR",
  "ko-KR": "ko-KR",
};

export const audioService = {
  getMode(): AudioMode {
    return currentMode;
  },

  setMode(mode: AudioMode) {
    currentMode = mode;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, mode);
      if (mode === "muted" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
    listeners.forEach((fn) => fn(mode));
  },

  toggleMute(): AudioMode {
    const next: AudioMode = currentMode === "all" ? "muted" : "all";
    audioService.setMode(next);
    if (next === "all") {
      audioService.playPop();
    }
    return next;
  },

  playPop() {
    playTone(520, 0.055, "sine", 0.08, 0, 680);
  },

  playSuccess() {
    playTone(523.25, 0.11, "triangle", 0.14, 0);
    playTone(659.25, 0.11, "triangle", 0.14, 0.08);
    playTone(783.99, 0.22, "triangle", 0.16, 0.16);
  },

  playError() {
    playTone(240, 0.14, "sawtooth", 0.09, 0, 195);
    playTone(185, 0.2, "sawtooth", 0.09, 0.12, 150);
  },

  playLevelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, 0.16, "triangle", 0.14, idx * 0.09);
    });
  },

  playWhoosh() {
    playTone(280, 0.12, "sine", 0.07, 0, 620);
  },

  playCoinJingle() {
    playTone(987.77, 0.08, "sine", 0.12, 0);
    playTone(1318.51, 0.22, "sine", 0.14, 0.07);
  },

  playChestClaim() {
    playTone(392.0, 0.1, "triangle", 0.14, 0);
    playTone(523.25, 0.1, "triangle", 0.14, 0.09);
    playTone(659.25, 0.12, "triangle", 0.15, 0.18);
    playTone(1046.5, 0.3, "triangle", 0.18, 0.28);
  },

  playRewardClaim() {
    playTone(659.25, 0.1, "sine", 0.13, 0);
    playTone(880.0, 0.12, "sine", 0.14, 0.09);
    playTone(1174.66, 0.24, "triangle", 0.15, 0.18);
  },

  playStreakFlame() {
    playTone(440, 0.09, "triangle", 0.12, 0, 660);
    playTone(660, 0.18, "triangle", 0.14, 0.08, 880);
  },

  playFanfare() {
    const notes = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 523.25, d: 0.1, t: 0.13 },
      { f: 659.25, d: 0.14, t: 0.24 },
      { f: 783.99, d: 0.16, t: 0.39 },
      { f: 1046.5, d: 0.36, t: 0.56 },
    ];
    notes.forEach((n) => playTone(n.f, n.d, "triangle", 0.16, n.t));
  },

  playCardSlide() {
    playTone(340, 0.08, "sine", 0.07, 0, 460);
  },

  playCardFlip() {
    playTone(420, 0.06, "sine", 0.08, 0, 590);
  },

  speakLanguage(
    text: string,
    langCode: string,
    rate = 1.0,
    callbacks?: { onStart?: () => void; onEnd?: () => void }
  ) {
    if (typeof window === "undefined") return;
    if (currentMode === "muted" || !("speechSynthesis" in window) || !text) {
      callbacks?.onEnd?.();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_LOCALE_MAP[langCode] ?? "ko-KR";
    utterance.rate = rate;
    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () => callbacks?.onEnd?.();
    window.speechSynthesis.speak(utterance);
  },
};

export function useAudioMode() {
  const [mode, setMode] = useState<AudioMode>("all");

  useEffect(() => {
    setMode(audioService.getMode());
    const sub = (next: AudioMode) => setMode(next);
    listeners.add(sub);
    return () => {
      listeners.delete(sub);
    };
  }, []);

  return {
    mode,
    isMuted: mode === "muted",
    toggleMute: audioService.toggleMute,
  };
}

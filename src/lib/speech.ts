"use client";

import { audioService } from "@/lib/audio-service";
import { getLearningPreferences } from "@/lib/preferences-store";

export interface SpeakOptions {
  lang?: string;
  rate?: number;
  audioUrl?: string | null;
  onStart?: () => void;
  onEnd?: () => void;
}

let activeAudio: HTMLAudioElement | null = null;

export function stopSpeaking() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Memutar audioUrl jika tersedia, atau fallback ke Web Speech API melalui audioService (menghormati tombol Mute global).
 */
export function speakText(text: string, options: SpeakOptions = {}): void {
  if (typeof window === "undefined") return;
  const {
    lang = "ko-KR",
    rate = getLearningPreferences().defaultSpeechRate,
    audioUrl,
    onStart,
    onEnd,
  } = options;

  stopSpeaking();

  if (audioService.getMode() === "muted") {
    onEnd?.();
    return;
  }

  const runTts = () => {
    audioService.speakLanguage(text, lang, rate, { onStart, onEnd });
  };

  if (audioUrl && (audioUrl.startsWith("http") || audioUrl.startsWith("/audio/"))) {
    const audio = new Audio(audioUrl);
    audio.playbackRate = rate;
    activeAudio = audio;
    let fellBack = false;

    audio.onplay = () => onStart?.();
    audio.onended = () => {
      activeAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      if (!fellBack) {
        fellBack = true;
        activeAudio = null;
        runTts();
      }
    };
    audio.play().catch(() => {
      if (!fellBack) {
        fellBack = true;
        activeAudio = null;
        runTts();
      }
    });
  } else {
    runTts();
  }
}

export interface SpeechRecognitionHandle {
  stop: () => void;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function startSpeechRecognition(params: {
  lang: string;
  onStart?: () => void;
  onResult: (transcript: string) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}): SpeechRecognitionHandle | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!SpeechRec) {
    params.onError?.("Browser Anda belum mendukung pengenalan suara otomatis.");
    return null;
  }

  const recognition = new SpeechRec();
  recognition.lang = params.lang;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onstart = () => params.onStart?.();
  recognition.onresult = (event) => {
    const transcript = event.results[0]?.[0]?.transcript ?? "";
    params.onResult(transcript);
  };
  recognition.onerror = (event) => {
    params.onError?.(event.error);
  };
  recognition.onend = () => params.onEnd?.();

  recognition.start();
  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    },
  };
}

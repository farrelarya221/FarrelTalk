"use client";

import { useSyncExternalStore } from "react";

export interface LearningPreferences {
  defaultHideRomanization: boolean;
  defaultSpeechRate: 1.0 | 0.75;
}

const STORAGE_KEY = "farreltalk-learning-prefs-v1";

const DEFAULT_PREFS: LearningPreferences = {
  defaultHideRomanization: false,
  defaultSpeechRate: 1.0,
};

let cachedRaw: string | null = null;
let cachedSnapshot: LearningPreferences = DEFAULT_PREFS;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function getLearningPreferences(): LearningPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = DEFAULT_PREFS;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<LearningPreferences>;
    cachedSnapshot = {
      defaultHideRomanization: Boolean(parsed.defaultHideRomanization),
      defaultSpeechRate: parsed.defaultSpeechRate === 0.75 ? 0.75 : 1.0,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function updateLearningPreferences(
  patch: Partial<LearningPreferences>
): LearningPreferences {
  const current = getLearningPreferences();
  const next: LearningPreferences = {
    defaultHideRomanization:
      patch.defaultHideRomanization !== undefined
        ? Boolean(patch.defaultHideRomanization)
        : current.defaultHideRomanization,
    defaultSpeechRate:
      patch.defaultSpeechRate === 0.75
        ? 0.75
        : patch.defaultSpeechRate === 1.0
        ? 1.0
        : current.defaultSpeechRate,
  };
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = next;
    } catch {
      // ignore storage quota errors
    }
  }
  emit();
  return next;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(listener);
  };
}

export function useLearningPreferences(): LearningPreferences {
  return useSyncExternalStore(
    subscribe,
    getLearningPreferences,
    () => DEFAULT_PREFS
  );
}

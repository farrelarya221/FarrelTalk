"use client";

import { useEffect, useState } from "react";
import type { SupportedLanguageCode } from "@/modules/languages/registry";

export interface GuestState {
  activeLangCode: SupportedLanguageCode;
  learningGoal: "work" | "study" | "general";
  initialLevel: "zero" | "familiar";
  dailyGoalMins: number;
  xpTotal: number;
  gems: number;
  streakCount: number;
  completedLessonIds: string[];
  claimedLandingChest: boolean;
}

const DEFAULT_GUEST: GuestState = {
  activeLangCode: "ko",
  learningGoal: "work",
  initialLevel: "zero",
  dailyGoalMins: 15,
  xpTotal: 0,
  gems: 20,
  streakCount: 1,
  completedLessonIds: [],
  claimedLandingChest: false,
};

const KEY = "merantalk_guest_v1";
const listeners = new Set<(s: GuestState) => void>();

export function getGuestState(): GuestState {
  if (typeof window === "undefined") return DEFAULT_GUEST;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_GUEST;
    return { ...DEFAULT_GUEST, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_GUEST;
  }
}

export function updateGuestState(patch: Partial<GuestState>): GuestState {
  const current = getGuestState();
  const next: GuestState = { ...current, ...patch };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  listeners.forEach((fn) => fn(next));
  return next;
}

export function addGuestReward(params: {
  xp?: number;
  gems?: number;
  completedLessonId?: string;
}): GuestState {
  const cur = getGuestState();
  const completed = params.completedLessonId
    ? Array.from(new Set([...cur.completedLessonIds, params.completedLessonId]))
    : cur.completedLessonIds;
  return updateGuestState({
    xpTotal: cur.xpTotal + (params.xp ?? 0),
    gems: cur.gems + (params.gems ?? 0),
    completedLessonIds: completed,
  });
}

export function useGuestState(): GuestState {
  const [state, setState] = useState<GuestState>(DEFAULT_GUEST);
  useEffect(() => {
    setState(getGuestState());
    const sub = (next: GuestState) => setState(next);
    listeners.add(sub);
    return () => {
      listeners.delete(sub);
    };
  }, []);
  return state;
}

/**
 * Kalkulasi progres naik level XP untuk popover TopBar:
 * Setiap level membutuhkan 100 XP (Level 1 = 0..99, Level 2 = 100..199, dst.)
 */
export function computeXpLevelProgress(xpTotal: number) {
  const xpForNextLevel = 100;
  const levelNumber = Math.floor(xpTotal / xpForNextLevel) + 1;
  const xpInLevel = xpTotal % xpForNextLevel;
  const xpRemaining = xpForNextLevel - xpInLevel;
  const percent = Math.round((xpInLevel / xpForNextLevel) * 100);
  return {
    levelNumber,
    xpInLevel,
    xpForNextLevel,
    xpRemaining,
    percent,
  };
}

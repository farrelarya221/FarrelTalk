export type SrsRating = "again" | "hard" | "good" | "easy";

export interface SrsState {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
}

export interface SrsUpdateResult extends SrsState {
  dueAt: Date;
  nextIntervalLabel: string;
}

/**
 * Algoritma SM-2 Modifikasi sesuai spesifikasi:
 * - again: repetitions = 0, intervalDays = 0 (muncul lagi 10 menit / akhir sesi), easeFactor = max(1.3, ef - 0.2)
 * - hard: intervalDays = max(1, round(intervalDays * 1.2)), easeFactor = max(1.3, ef - 0.15)
 * - good: repetitions += 1; rep 1 -> 1 hari, rep 2 -> 6 hari, selanjutnya round(intervalDays * easeFactor)
 * - easy: repetitions += 1; intervalDays = round(nextGoodInterval * 1.3), easeFactor += 0.15
 */
export function calculateNextSrs(
  current: SrsState,
  rating: SrsRating,
  now: Date = new Date()
): SrsUpdateResult {
  let { easeFactor, intervalDays, repetitions, lapses } = current;

  const computeGoodInterval = (rep: number, prevInterval: number, ef: number) => {
    if (rep <= 1) return 1;
    if (rep === 2) return 6;
    return Math.max(1, Math.round(prevInterval * ef));
  };

  let dueAt: Date;

  switch (rating) {
    case "again": {
      repetitions = 0;
      intervalDays = 0;
      lapses += 1;
      easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
      dueAt = new Date(now.getTime() + 10 * 60 * 1000); // 10 menit lagi / sesi sama
      break;
    }
    case "hard": {
      const base = intervalDays > 0 ? intervalDays : 1;
      intervalDays = Math.max(1, Math.round(base * 1.2));
      easeFactor = Math.max(1.3, Number((easeFactor - 0.15).toFixed(2)));
      dueAt = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
      break;
    }
    case "good": {
      repetitions += 1;
      intervalDays = computeGoodInterval(repetitions, intervalDays, easeFactor);
      dueAt = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
      break;
    }
    case "easy": {
      repetitions += 1;
      const nextGood = computeGoodInterval(repetitions, intervalDays, easeFactor);
      intervalDays = Math.max(1, Math.round(nextGood * 1.3));
      easeFactor = Number((easeFactor + 0.15).toFixed(2));
      dueAt = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
      break;
    }
  }

  return {
    easeFactor,
    intervalDays,
    repetitions,
    lapses,
    dueAt,
    nextIntervalLabel: formatIntervalLabel(rating, intervalDays),
  };
}

export function formatIntervalLabel(
  rating: SrsRating,
  intervalDays: number
): string {
  if (rating === "again" || intervalDays === 0) return "10 menit";
  if (intervalDays === 1) return "1 hari";
  if (intervalDays < 30) return `${intervalDays} hari`;
  const months = Math.round(intervalDays / 30);
  return `${months} bulan`;
}

export function previewAllSrsRatings(
  current: SrsState
): Record<SrsRating, string> {
  return {
    again: calculateNextSrs(current, "again").nextIntervalLabel,
    hard: calculateNextSrs(current, "hard").nextIntervalLabel,
    good: calculateNextSrs(current, "good").nextIntervalLabel,
    easy: calculateNextSrs(current, "easy").nextIntervalLabel,
  };
}

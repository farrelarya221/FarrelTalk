export function triggerHaptic(pattern: number | number[] = 10): void {
  if (typeof window === "undefined") return;
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore if vibration blocked by browser policy
    }
  }
}

export function triggerSuccessHaptic(): void {
  triggerHaptic([12, 30, 18]);
}

export function triggerRewardHaptic(): void {
  // Spesifikasi 2.5: [20, 40, 20] saat klaim peti hadiah atau lulus ujian
  triggerHaptic([20, 40, 20]);
}

export function triggerErrorHaptic(): void {
  triggerHaptic([30, 20, 30]);
}

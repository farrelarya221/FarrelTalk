import type { FlashcardSeedItem } from "./types";
import type { VocabTuple } from "./vocab-fase1-builder";

export type { VocabTuple } from "./vocab-fase1-builder";

/**
 * Tema Fase 2 — Ujian Dasar–Menengah (TOPIK I–II & EPS-TOPIK, JLPT N5–N4, HSK 1–3, CEFR A2–B1).
 */
export const FASE2_THEMES = [
  "Belanja & Uang",
  "Cuaca & Alam",
  "Hobi & Waktu Luang",
  "Sekolah & Pendidikan",
  "Rumah & Tempat Tinggal",
  "Perasaan & Kepribadian",
  "Komunikasi & Teknologi",
  "Perjalanan & Liburan",
  "Tubuh & Penampilan",
  "Kota & Layanan Publik",
  "Kata Kerja Menengah",
  "Kata Sifat & Keterangan Menengah",
] as const;

/**
 * Tema Fase 3 — Level Lanjut (TOPIK 3–6, JLPT N3–N1, HSK 4–6, CEFR B2–C2, TOEFL iBT).
 */
export const FASE3_THEMES = [
  "Sosial & Masyarakat",
  "Ekonomi & Bisnis",
  "Politik & Hukum",
  "Sains & Teknologi",
  "Lingkungan & Alam",
  "Budaya & Seni",
  "Media & Opini",
  "Akademik & Penelitian",
  "Konsep Abstrak",
  "Ungkapan & Idiom",
] as const;

/**
 * Builder generik untuk paket kosakata bertema (Fase 2 / Fase 3).
 * Kunci objek = nama tema (disimpan di kolom `topic`). Duplikat `front` di dalam paket diabaikan.
 */
export function buildTopicFlashcards(
  byTopic: Record<string, VocabTuple[]>
): FlashcardSeedItem[] {
  const result: FlashcardSeedItem[] = [];
  const seenFronts = new Set<string>();

  for (const [topic, tuples] of Object.entries(byTopic)) {
    for (const row of tuples) {
      const [
        levelCode,
        front,
        reading,
        meaning,
        pos,
        exampleSentence,
        exampleMeaning,
        metaJson,
        pronunciationNote,
      ] = row;
      const key = front.trim();
      if (!key || seenFronts.has(key)) continue;
      seenFronts.add(key);

      result.push({
        levelCode,
        front: key,
        reading,
        meaning,
        topic,
        pos,
        exampleSentence,
        exampleMeaning,
        ...(metaJson ? { metaJson } : {}),
        ...(pronunciationNote ? { pronunciationNote } : {}),
      });
    }
  }

  return result;
}

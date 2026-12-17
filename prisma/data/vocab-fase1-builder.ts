import type { FlashcardSeedItem } from "./types";

/**
 * 10 Tema Harian Seragam — Roadmap Fase 1 FarrelTalk
 */
export const FASE1_THEMES = [
  "Salam & Perkenalan",
  "Angka & Waktu",
  "Keluarga",
  "Makanan & Minuman",
  "Tempat & Arah",
  "Rutinitas Harian",
  "Pekerjaan & Karier",
  "Transportasi",
  "Kesehatan & Darurat",
  "Kata Kerja & Sifat Dasar",
] as const;

export type Fase1Theme = (typeof FASE1_THEMES)[number];

/**
 * Tuple kompak untuk penulisan kosakata Fase 1 yang akurat & mudah dirawat:
 * [levelCode, front, reading, meaning, pos, exampleSentence, exampleMeaning, metaJson?, pronunciationNote?]
 */
export type VocabTuple = [
  levelCode: string,
  front: string,
  reading: string,
  meaning: string,
  pos: string,
  exampleSentence: string,
  exampleMeaning: string,
  metaJson?: Record<string, unknown>,
  pronunciationNote?: string,
];

export function buildThemeFlashcards(
  byTheme: Record<Fase1Theme, VocabTuple[]>
): FlashcardSeedItem[] {
  const result: FlashcardSeedItem[] = [];
  const seenFronts = new Set<string>();

  for (const theme of FASE1_THEMES) {
    const tuples = byTheme[theme] ?? [];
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
        topic: theme,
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

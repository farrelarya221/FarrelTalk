import type { SupportedLanguageCode } from "@/modules/languages/registry";

export interface FlashcardMeta {
  // Korea
  dictForm?: string;
  politeForm?: string;
  register?: "formal" | "polite" | "informal";
  // Jepang
  furigana?: string;
  // Mandarin
  measureWord?: string;
  // Jerman & Prancis
  article?: string;
  plural?: string;
  // Inggris
  irregular?: {
    v1: string;
    v2: string;
    v3: string;
  };
}

export const POS_LABELS_ID: Record<string, string> = {
  noun: "Kata Benda",
  verb: "Kata Kerja",
  adjective: "Kata Sifat",
  adverb: "Kata Keterangan",
  phrase: "Frasa",
  number: "Angka",
  pronoun: "Kata Ganti",
  preposition: "Preposisi",
  conjunction: "Konjungsi",
  interjection: "Seruan",
};

export const REGISTER_LABELS_ID: Record<string, string> = {
  formal: "Formal",
  polite: "Sopan (-아요/어요)",
  informal: "Kasual (Banmal)",
};

export const DICTIONARY_SEARCH_PLACEHOLDERS: Record<SupportedLanguageCode, string> = {
  ko: "Cari Hangul, romanisasi, catatan Batchim, atau arti Indonesia...",
  ja: "Cari Kanji, Hiragana/Katakana, Furigana, romaji, atau arti...",
  zh: "Cari Hanzi, Pinyin bertanda nada, kata satuan, atau arti...",
  en: "Cari kosakata Inggris, IPA, irregular verb, atau arti Indonesia...",
  de: "Cari kosakata Jerman (der/die/das), bentuk jamak, atau arti...",
  fr: "Cari kosakata Prancis (le/la/un/une), bentuk jamak, atau arti...",
};

export const FLASHCARD_SEARCH_PLACEHOLDERS: Record<SupportedLanguageCode, string> = {
  ko: "Cari Hangul, romanisasi, bentuk sopan, atau arti Indonesia...",
  ja: "Cari Kanji, Furigana, romaji, atau arti Indonesia...",
  zh: "Cari Hanzi, Pinyin, kata satuan, atau arti Indonesia...",
  en: "Cari kosakata Inggris, IPA, V1/V2/V3, atau arti Indonesia...",
  de: "Cari kosakata Jerman (der/die/das), jamak, atau arti Indonesia...",
  fr: "Cari kosakata Prancis (le/la), jamak, atau arti Indonesia...",
};

export const OFFICIAL_LEVEL_CODES: Record<SupportedLanguageCode, string[]> = {
  ko: ["TOPIK_1", "TOPIK_2", "TOPIK_3", "TOPIK_4", "TOPIK_5", "TOPIK_6", "EPS_TOPIK_CBT"],
  ja: ["JLPT_N5", "JLPT_N4", "JLPT_N3", "JLPT_N2", "JLPT_N1"],
  en: ["CEFR_A1", "CEFR_A2", "CEFR_B1", "CEFR_B2", "CEFR_C1", "CEFR_C2", "TOEFL_IBT"],
  de: ["CEFR_A1", "CEFR_A2", "CEFR_B1", "CEFR_B2", "CEFR_C1", "CEFR_C2"],
  fr: ["DELF_A1", "DELF_A2", "DELF_B1", "DELF_B2", "DALF_C1", "DALF_C2"],
  zh: ["HSK_1", "HSK_2", "HSK_3", "HSK_4", "HSK_5", "HSK_6"],
};

export function parseFlashcardMeta(raw: unknown): FlashcardMeta | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const meta: FlashcardMeta = {};

  if (typeof obj.dictForm === "string" && obj.dictForm.trim()) meta.dictForm = obj.dictForm.trim();
  if (typeof obj.politeForm === "string" && obj.politeForm.trim()) meta.politeForm = obj.politeForm.trim();
  if (obj.register === "formal" || obj.register === "polite" || obj.register === "informal") {
    meta.register = obj.register;
  }
  if (typeof obj.furigana === "string" && obj.furigana.trim()) meta.furigana = obj.furigana.trim();
  if (typeof obj.measureWord === "string" && obj.measureWord.trim()) meta.measureWord = obj.measureWord.trim();
  if (typeof obj.article === "string" && obj.article.trim()) meta.article = obj.article.trim();
  if (typeof obj.plural === "string" && obj.plural.trim()) meta.plural = obj.plural.trim();

  if (obj.irregular && typeof obj.irregular === "object" && !Array.isArray(obj.irregular)) {
    const irr = obj.irregular as Record<string, unknown>;
    if (typeof irr.v1 === "string" && typeof irr.v2 === "string" && typeof irr.v3 === "string") {
      meta.irregular = { v1: irr.v1, v2: irr.v2, v3: irr.v3 };
    }
  }

  return Object.keys(meta).length > 0 ? meta : null;
}

export function extractTopicAndNote(
  topic: string | null | undefined,
  pronunciationNote: string | null | undefined
): { theme: string | null; cleanNote: string | null } {
  const rawNote = pronunciationNote ?? null;
  if (!rawNote) {
    return { theme: topic ?? null, cleanNote: null };
  }
  const match = rawNote.match(/^\[Tema:\s*([^\]]+)\]\s*(.*)$/);
  if (!match) {
    return { theme: topic ?? null, cleanNote: rawNote.trim() || null };
  }
  return {
    theme: topic ?? match[1].trim(),
    cleanNote: match[2].trim() || null,
  };
}

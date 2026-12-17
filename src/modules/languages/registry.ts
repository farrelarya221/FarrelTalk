export type SupportedLanguageCode = "ko" | "ja" | "en" | "de" | "fr" | "zh";

export interface LanguageConfig {
  code: SupportedLanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  certName: string;
  scriptTitle: string;
  scriptDescription: string;
  scriptRoute: string;
  accentColor: string;
  dotClass: string;
  softBadgeClass: string;
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  speechLang: string;
  fontClass: string;
  requiresImeComposition: boolean;
  supportsRomanizationToggle: boolean;
  supportsHonorifics: boolean;
  allLevels: string[];
  firstLessonSlug: string;
  tagline: string;
}

export const LANGUAGE_REGISTRY: Record<SupportedLanguageCode, LanguageConfig> = {
  ja: {
    code: "ja",
    name: "Bahasa Jepang",
    nativeName: "日本語",
    flag: "🇯🇵",
    certName: "JLPT N5 - N1",
    scriptTitle: "Kana Studio",
    scriptDescription: "Hiragana, Katakana, & Kanvas Tracing",
    scriptRoute: "/kana",
    accentColor: "#E11D48",
    dotClass: "bg-rose-500",
    softBadgeClass: "bg-rose-50 text-rose-700 border-rose-200/90",
    accentBgClass: "bg-rose-500",
    accentTextClass: "text-rose-700",
    accentBorderClass: "border-rose-200",
    speechLang: "ja-JP",
    fontClass: "font-japanese",
    requiresImeComposition: true,
    supportsRomanizationToggle: true,
    supportsHonorifics: false,
    allLevels: ["JLPT N5", "JLPT N4", "JLPT N3", "JLPT N2", "JLPT N1"],
    firstLessonSlug: "ja-n5-u1-aisatsu",
    tagline: "Jalur populer Tokutei Ginou, magang Jepang, dan sertifikasi JLPT resmi N5-N1.",
  },
  en: {
    code: "en",
    name: "Bahasa Inggris (US)",
    nativeName: "English",
    flag: "🇺🇸",
    certName: "CEFR A1-C2 / TOEFL iBT",
    scriptTitle: "Alphabet & Phonics",
    scriptDescription: "Fonetik Latin, Bunyi Vokal, & Pelafalan US",
    scriptRoute: "/alfabet/en",
    accentColor: "#2563EB",
    dotClass: "bg-blue-600",
    softBadgeClass: "bg-blue-50 text-blue-700 border-blue-200/90",
    accentBgClass: "bg-blue-600",
    accentTextClass: "text-blue-700",
    accentBorderClass: "border-blue-200",
    speechLang: "en-US",
    fontClass: "font-sans",
    requiresImeComposition: false,
    supportsRomanizationToggle: false,
    supportsHonorifics: false,
    allLevels: ["CEFR A1", "CEFR A2", "CEFR B1", "CEFR B2", "CEFR C1-C2", "TOEFL iBT"],
    firstLessonSlug: "en-a1-u1-greetings",
    tagline: "Kuasai percakapan global, beasiswa luar negeri, dan simulasi TOEFL iBT.",
  },
  de: {
    code: "de",
    name: "Bahasa Jerman",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    certName: "Goethe A1 - C2",
    scriptTitle: "Alphabet & Umlaut",
    scriptDescription: "Huruf Umlaut (ä, ö, ü), Eszett (ß), & Fonetik",
    scriptRoute: "/alfabet/de",
    accentColor: "#D97706",
    dotClass: "bg-amber-500",
    softBadgeClass: "bg-amber-50 text-amber-800 border-amber-200/90",
    accentBgClass: "bg-amber-500",
    accentTextClass: "text-amber-800",
    accentBorderClass: "border-amber-200",
    speechLang: "de-DE",
    fontClass: "font-sans",
    requiresImeComposition: false,
    supportsRomanizationToggle: false,
    supportsHonorifics: false,
    allLevels: ["Goethe A1", "Goethe A2", "Goethe B1", "Goethe B2", "Goethe C1-C2"],
    firstLessonSlug: "de-a1-u1-hallo",
    tagline: "Persiapan program Ausbildung, kuliah teknik, dan ujian Goethe-Zertifikat.",
  },
  fr: {
    code: "fr",
    name: "Bahasa Prancis",
    nativeName: "Français",
    flag: "🇫🇷",
    certName: "DELF-DALF A1 - C2",
    scriptTitle: "Alphabet & Aksentuasi",
    scriptDescription: "Aksen (é, è, ê, ç) & Pelafalan Nasal Prancis",
    scriptRoute: "/alfabet/fr",
    accentColor: "#4F46E5",
    dotClass: "bg-indigo-600",
    softBadgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/90",
    accentBgClass: "bg-indigo-600",
    accentTextClass: "text-indigo-700",
    accentBorderClass: "border-indigo-200",
    speechLang: "fr-FR",
    fontClass: "font-sans",
    requiresImeComposition: false,
    supportsRomanizationToggle: false,
    supportsHonorifics: false,
    allLevels: ["DELF A1", "DELF A2", "DELF B1", "DELF B2", "DALF C1-C2"],
    firstLessonSlug: "fr-a1-u1-bonjour",
    tagline: "Belajar dari dasar hingga siap menghadapi ujian resmi DELF-DALF.",
  },
  zh: {
    code: "zh",
    name: "Bahasa Mandarin",
    nativeName: "中文",
    flag: "🇨🇳",
    certName: "HSK 1 - HSK 6",
    scriptTitle: "Pinyin & Nada Studio",
    scriptDescription: "4 Nada + Netral, Pinyin Awal/Akhir, & Latihan Nada",
    scriptRoute: "/pinyin",
    accentColor: "#DC2626",
    dotClass: "bg-red-500",
    softBadgeClass: "bg-red-50 text-red-700 border-red-200/90",
    accentBgClass: "bg-red-500",
    accentTextClass: "text-red-700",
    accentBorderClass: "border-red-200",
    speechLang: "zh-CN",
    fontClass: "font-chinese",
    requiresImeComposition: true,
    supportsRomanizationToggle: true,
    supportsHonorifics: false,
    allLevels: ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"],
    firstLessonSlug: "zh-hsk1-u1-nihao",
    tagline: "Kuasai 4 nada, kosakata bisnis Asia, dan persiapan penuh HSK 1 hingga HSK 6.",
  },
  ko: {
    code: "ko",
    name: "Bahasa Korea",
    nativeName: "한국어",
    flag: "🇰🇷",
    certName: "TOPIK I-II & EPS-TOPIK",
    scriptTitle: "Hangul Studio",
    scriptDescription: "40 Jamo, Perakit Suku Kata, & Lab Bunyi Batchim",
    scriptRoute: "/hangul",
    accentColor: "#0284C7",
    dotClass: "bg-sky-600",
    softBadgeClass: "bg-sky-50 text-sky-700 border-sky-200/90",
    accentBgClass: "bg-sky-600",
    accentTextClass: "text-sky-700",
    accentBorderClass: "border-sky-200",
    speechLang: "ko-KR",
    fontClass: "font-korean",
    requiresImeComposition: true,
    supportsRomanizationToggle: true,
    supportsHonorifics: true,
    allLevels: ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5-6", "EPS-TOPIK CBT"],
    firstLessonSlug: "ko-topik1-u1-salam-perkenalan",
    tagline: "Siap kuliah, kerja resmi G to G (EPS-TOPIK CBT), dan sertifikasi TOPIK I-II.",
  },
};

export const LANGUAGE_LIST: LanguageConfig[] = [
  LANGUAGE_REGISTRY.ko,
  LANGUAGE_REGISTRY.ja,
  LANGUAGE_REGISTRY.en,
  LANGUAGE_REGISTRY.de,
  LANGUAGE_REGISTRY.fr,
  LANGUAGE_REGISTRY.zh,
];

export function isSupportedLanguage(code: string): code is SupportedLanguageCode {
  return code in LANGUAGE_REGISTRY;
}

export function getLanguageConfig(code?: string | null): LanguageConfig {
  if (code && isSupportedLanguage(code)) {
    return LANGUAGE_REGISTRY[code];
  }
  return LANGUAGE_REGISTRY.ko;
}

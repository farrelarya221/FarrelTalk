export const HANGUL_BASE = 0xac00;
export const HANGUL_END = 0xd7a3;

export const CHOSEONG = [
  { glyph: "ㄱ", rom: "g" },
  { glyph: "ㄲ", rom: "kk" },
  { glyph: "ㄴ", rom: "n" },
  { glyph: "ㄷ", rom: "d" },
  { glyph: "ㄸ", rom: "tt" },
  { glyph: "ㄹ", rom: "r" },
  { glyph: "ㅁ", rom: "m" },
  { glyph: "ㅂ", rom: "b" },
  { glyph: "ㅃ", rom: "pp" },
  { glyph: "ㅅ", rom: "s" },
  { glyph: "ㅆ", rom: "ss" },
  { glyph: "ㅇ", rom: "" },
  { glyph: "ㅈ", rom: "j" },
  { glyph: "ㅉ", rom: "jj" },
  { glyph: "ㅊ", rom: "ch" },
  { glyph: "ㅋ", rom: "k" },
  { glyph: "ㅌ", rom: "t" },
  { glyph: "ㅍ", rom: "p" },
  { glyph: "ㅎ", rom: "h" },
] as const;

export const JUNGSEONG = [
  { glyph: "ㅏ", rom: "a" },
  { glyph: "ㅐ", rom: "ae" },
  { glyph: "ㅑ", rom: "ya" },
  { glyph: "ㅒ", rom: "yae" },
  { glyph: "ㅓ", rom: "eo" },
  { glyph: "ㅔ", rom: "e" },
  { glyph: "ㅕ", rom: "yeo" },
  { glyph: "ㅖ", rom: "ye" },
  { glyph: "ㅗ", rom: "o" },
  { glyph: "ㅘ", rom: "wa" },
  { glyph: "ㅙ", rom: "wae" },
  { glyph: "ㅚ", rom: "oe" },
  { glyph: "ㅛ", rom: "yo" },
  { glyph: "ㅜ", rom: "u" },
  { glyph: "ㅝ", rom: "wo" },
  { glyph: "ㅞ", rom: "we" },
  { glyph: "ㅟ", rom: "wi" },
  { glyph: "ㅠ", rom: "yu" },
  { glyph: "ㅡ", rom: "eu" },
  { glyph: "ㅢ", rom: "ui" },
  { glyph: "ㅣ", rom: "i" },
] as const;

export const JONGSEONG_ALL = [
  "", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ",
  "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
] as const;

export const JONGSEONG_COMMON = [
  { glyph: "Tanpa", rom: "", index: 0 },
  { glyph: "ㄱ", rom: "k", index: 1 },
  { glyph: "ㄴ", rom: "n", index: 4 },
  { glyph: "ㄷ", rom: "t", index: 7 },
  { glyph: "ㄹ", rom: "l", index: 8 },
  { glyph: "ㅁ", rom: "m", index: 16 },
  { glyph: "ㅂ", rom: "p", index: 17 },
  { glyph: "ㅅ", rom: "t", index: 19 },
  { glyph: "ㅇ", rom: "ng", index: 21 },
] as const;

export function composeHangul(
  choIdx: number,
  jungIdx: number,
  jongIdx = 0
): string {
  const safeCho = Math.max(0, Math.min(18, choIdx));
  const safeJung = Math.max(0, Math.min(20, jungIdx));
  const safeJong = Math.max(0, Math.min(27, jongIdx));
  const codePoint = HANGUL_BASE + (safeCho * 21 + safeJung) * 28 + safeJong;
  return String.fromCharCode(codePoint);
}

export function decomposeHangul(char: string): {
  cho: string;
  jung: string;
  jong: string;
} | null {
  if (!char) return null;
  const code = char.charCodeAt(0);
  if (code < HANGUL_BASE || code > HANGUL_END) return null;
  const offset = code - HANGUL_BASE;
  const choIdx = Math.floor(offset / (21 * 28));
  const jungIdx = Math.floor((offset % (21 * 28)) / 28);
  const jongIdx = offset % 28;
  return {
    cho: CHOSEONG[choIdx].glyph,
    jung: JUNGSEONG[jungIdx].glyph,
    jong: JONGSEONG_ALL[jongIdx],
  };
}

export interface BatchimRuleItem {
  id: string;
  written: string;
  spoken: string;
  romanization: string;
  rule: string;
  meaning: string;
  explanation: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
}

export const BATCHIM_RULES: BatchimRuleItem[] = [
  {
    id: "liaison-hangukeo",
    written: "한국어",
    spoken: "한구거",
    romanization: "han-gu-geo",
    rule: "Liaison (Yeon-eum)",
    meaning: "Bahasa Korea",
    explanation:
      "Konsonan akhir ㄱ bertemu huruf kosong ㅇ di suku kata berikutnya, sehingga bunyi ㄱ berpindah menjadi awal suku kata berikutnya.",
    quizQuestion: "Bagaimana pelafalan aktual kata '한국어'?",
    quizOptions: ["[한국어] han-guk-eo", "[한구거] han-gu-geo", "[한궁어] han-gung-eo"],
    quizCorrectIndex: 1,
  },
  {
    id: "nasal-gamsahamnida",
    written: "감사합니다",
    spoken: "감사함니다",
    romanization: "gam-sa-ham-ni-da",
    rule: "Nasalisasi (Bi-eum-hwa)",
    meaning: "Terima kasih (formal)",
    explanation:
      "Konsonan akhir ㅂ bertemu ㄴ berubah lembut menjadi bunyi sengau ㅁ agar mudah dilafalkan.",
    quizQuestion: "Batchim ㅂ sebelum ㄴ pada '감사합니다' dilafalkan sebagai...",
    quizOptions: ["[p] hap-ni-da", "[m] ham-ni-da", "[b] hab-ni-da"],
    quizCorrectIndex: 1,
  },
  {
    id: "liaison-churip",
    written: "출입 금지",
    spoken: "추립 금지",
    romanization: "chu-rip geum-ji",
    rule: "Liaison (Kosakata EPS-TOPIK)",
    meaning: "Dilarang masuk",
    explanation:
      "Batchim ㄹ pada 출 berpindah melafalkan suku kata 입 menjadi 립.",
    quizQuestion: "Pelafalan yang benar untuk rambu pabrik '출입 금지' adalah...",
    quizOptions: ["[추립 금지]", "[출입 금지]", "[춘입 금지]"],
    quizCorrectIndex: 0,
  },
  {
    id: "palatal-gachi",
    written: "같이",
    spoken: "가치",
    romanization: "ga-chi",
    rule: "Palatalisasi",
    meaning: "Bersama-sama",
    explanation:
      "Batchim ㅌ yang diikuti vokal 이 selalu berubah bunyi menjadi 치 (chi).",
    quizQuestion: "Kata '같이' (bersama-sama) dibaca seperti...",
    quizOptions: ["[가티] ga-ti", "[가치] ga-chi", "[갓이] gat-i"],
    quizCorrectIndex: 1,
  },
  {
    id: "aspiration-chukhahae",
    written: "축하해요",
    spoken: "추카해요",
    romanization: "chu-ka-hae-yo",
    rule: "Aspirasi (Geoseonsori-doegi)",
    meaning: "Selamat!",
    explanation:
      "Batchim ㄱ bertemu konsonan ㅎ melebur menjadi bunyi aspirasi ㅋ (kh).",
    quizQuestion: "Gabungan ㄱ + ㅎ pada '축하해요' menghasilkan bunyi...",
    quizOptions: ["[추카해요] chu-ka-hae-yo", "[축하해요] chuk-ha-hae-yo", "[추가해요] chu-ga-hae-yo"],
    quizCorrectIndex: 0,
  },
  {
    id: "nasal-hangnyeon",
    written: "작년",
    spoken: "장년",
    romanization: "jang-nyeon",
    rule: "Nasalisasi ㄱ → ㅇ",
    meaning: "Tahun lalu",
    explanation:
      "Batchim ㄱ yang diikuti konsonan sengau ㄴ berubah menjadi bunyi ㅇ (ng).",
    quizQuestion: "Pelafalan tepat untuk kata '작년' (tahun lalu) adalah...",
    quizOptions: ["[작년] jak-nyeon", "[장년] jang-nyeon", "[자년] ja-nyeon"],
    quizCorrectIndex: 1,
  },
];

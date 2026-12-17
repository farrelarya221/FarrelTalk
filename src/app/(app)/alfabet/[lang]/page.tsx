"use client";

import React from "react";
import { useParams } from "next/navigation";
import { SpeakerHigh } from "@phosphor-icons/react";
import { getLanguageConfig } from "@/modules/languages/registry";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { speakText } from "@/lib/speech";

const PHONICS_DATA: Record<
  string,
  Array<{ symbol: string; ipa: string; example: string; meaning: string; tip: string }>
> = {
  en: [
    { symbol: "th (voiced)", ipa: "/ð/", example: "this / mother", meaning: "ini / ibu", tip: "Ujung lidah sedikit di antara gigi dengan getaran pita suara." },
    { symbol: "th (voiceless)", ipa: "/θ/", example: "think / thank", meaning: "berpikir / terima kasih", tip: "Ujung lidah di antara gigi, hembuskan angin tanpa getaran." },
    { symbol: "æ", ipa: "/æ/", example: "cat / apple", meaning: "kucing / apel", tip: "Buka mulut seperti 'a' sambil menarik sudut bibir seperti 'e'." },
    { symbol: "r (US)", ipa: "/ɹ/", example: "right / water", meaning: "benar / air", tip: "Lidah melengkung ringan ke belakang tanpa menyentuh langit-langit." },
    { symbol: "sh", ipa: "/ʃ/", example: "she / English", meaning: "dia / Inggris", tip: "Seperti bunyi 'sy' pada kata 'syarat'." },
    { symbol: "ch", ipa: "/tʃ/", example: "check / teacher", meaning: "periksa / guru", tip: "Seperti 'c' dengan hembusan angin jelas." },
  ],
  de: [
    { symbol: "Ä / ä", ipa: "/ɛː/", example: "Mädchen / Käse", meaning: "gadis / keju", tip: "Dibaca seperti 'e' terbuka pada kata 'bebek'." },
    { symbol: "Ö / ö", ipa: "/øː/", example: "schön / öffnen", meaning: "indah / membuka", tip: "Bulatkan bibir seperti 'o' tetapi ucapkan 'e'." },
    { symbol: "Ü / ü", ipa: "/yː/", example: "über / Tür", meaning: "di atas / pintu", tip: "Bulatkan bibir seperti 'u' tetapi ucapkan 'i'." },
    { symbol: "ß (Eszett)", ipa: "/s/", example: "Straße / groß", meaning: "jalan / besar", tip: "Selalu dibaca 'ss' tajam tak bersuara." },
    { symbol: "ch", ipa: "/ç/ / /x/", example: "ich / Buch", meaning: "saya / buku", tip: "Halus di depan setelah i/e, parau di belakang setelah a/o/u." },
    { symbol: "ei / ie", ipa: "/aɪ/ / /iː/", example: "eins / Liebe", meaning: "satu / cinta", tip: "'ei' dibaca 'ai', sedangkan 'ie' dibaca 'i' panjang." },
  ],
  fr: [
    { symbol: "é (accent aigu)", ipa: "/e/", example: "café / étudiant", meaning: "kopi / pelajar", tip: "Dibaca 'e' tertutup yang jernih seperti pada kata 'sore'." },
    { symbol: "è / ê", ipa: "/ɛ/", example: "mère / fenêtre", meaning: "ibu / jendela", tip: "Dibaca 'e' terbuka seperti pada kata 'nenek'." },
    { symbol: "ç (cédille)", ipa: "/s/", example: "français / garçon", meaning: "Prancis / anak laki-laki", tip: "Mengubah bunyi huruf 'c' sebelum a/o/u menjadi 's'." },
    { symbol: "on / an", ipa: "/ɔ̃/ / /ɑ̃/", example: "bonjour / merci", meaning: "halo / terima kasih", tip: "Vokal nasal: keluarkan sebagian udara lewat hidung tanpa menutup n." },
    { symbol: "u", ipa: "/y/", example: "tu / salut", meaning: "kamu / hai", tip: "Bentuk bibir 'u' sambil melafalkan 'i'." },
    { symbol: "r (Prancis)", ipa: "/ʁ/", example: "Paris / merci", meaning: "Paris / terima kasih", tip: "Getaran halus di pangkal tenggorokan (uvular)." },
  ],
};

export default function AlfabetStudioPage() {
  const params = useParams<{ lang: string }>();
  const langCode = params?.lang ?? "en";
  const lang = getLanguageConfig(langCode);
  const items = PHONICS_DATA[lang.code] ?? PHONICS_DATA.en;

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: `/curriculum/${lang.code}` },
          { label: lang.scriptTitle },
        ]}
      />

      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {lang.scriptTitle} {lang.flag}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang.scriptDescription} — ketuk kartu untuk mendengar pelafalan native ({lang.speechLang}).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() =>
              speakText(item.example.split("/")[0].trim(), {
                lang: lang.speechLang,
                rate: 0.9,
              })
            }
            className="flex flex-col justify-between rounded-3xl border-2 border-b-4 border-slate-200 bg-[var(--bg-surface)] p-5 text-left transition hover:border-sky-400 active:translate-y-[2px] dark:border-slate-700"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {item.symbol}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {item.ipa}
                </span>
              </div>
              <div className="mt-3 text-sm font-bold text-sky-700 dark:text-sky-400">
                {item.example}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Arti: {item.meaning}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.tip}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-extrabold text-sky-600 dark:text-sky-400">
              <SpeakerHigh size={16} weight="fill" /> Putar Contoh Pelafalan
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Clock } from "@phosphor-icons/react/dist/ssr";
import { getLanguageConfig, LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { MarketingNavbar } from "@/components/layout/MarketingNavbar";

const ROADMAP_MILESTONES: Record<
  string,
  Array<{
    stage: string;
    duration: string;
    summary: string;
    ctaHref: string;
  }>
> = {
  ko: [
    {
      stage: "Tahap 1: Kuasai 40 Jamo & Batchim (Hangul Studio)",
      duration: "1 - 2 Minggu",
      summary: "Menulis 14 konsonan dasar, 5 konsonan ganda, 21 vokal, merakit suku kata, dan memahami perubahan bunyi Batchim.",
      ctaHref: "/hangul",
    },
    {
      stage: "Tahap 2: TOPIK I (Level 1 & 2)",
      duration: "2 - 3 Bulan",
      summary: "1.500+ kosakata pemula, pola sopan Haeyoche (-아/어요), partikel dasar, serta simulasi Listening & Reading (skor maks 200).",
      ctaHref: "/curriculum/ko",
    },
    {
      stage: "Tahap 3: TOPIK II (Level 3 & 4)",
      duration: "2 - 4 Bulan",
      summary: "Membaca teks menengah-atas, penulisan esai terstruktur, serta kosakata profesional Korea.",
      ctaHref: "/curriculum/ko",
    },
    {
      stage: "Tahap 4: TOPIK II (Level 5 - 6) & Tryout CBT EPS-TOPIK",
      duration: "3 - 6 Bulan",
      summary: "Latihan rambu K3 pabrik, percakapan kerja, dan simulasi CBT 40 soal dalam 50 menit (100% gratis terbuka).",
      ctaHref: "/exam/ko/EPS_TOPIK_CBT",
    },
  ],
};

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const lang = getLanguageConfig(track);

  const stages = ROADMAP_MILESTONES[lang.code] ?? [
    {
      stage: `Tahap 1: Pondasi ${lang.scriptTitle}`,
      duration: "1 - 2 Minggu",
      summary: lang.scriptDescription,
      ctaHref: lang.scriptRoute,
    },
    {
      stage: `Tahap 2: Level Dasar & Menengah (${lang.allLevels.slice(0, 3).join(", ")})`,
      duration: "2 - 4 Bulan",
      summary: `Kurikulum terstruktur ${lang.certName}, latihan tata bahasa, SRS flashcard, dan Klinik Kesalahan.`,
      ctaHref: `/curriculum/${lang.code}`,
    },
    {
      stage: `Tahap 3: Sertifikasi Mahir (${lang.allLevels.slice(3).join(", ") || lang.certName})`,
      duration: "3 - 6 Bulan",
      summary: `Materi tingkat lanjut dan simulasi ujian kesiapan ${lang.certName} berbatas waktu — terbuka 100% gratis.`,
      ctaHref: `/curriculum/${lang.code}`,
    },
  ];

  return (
    <div className="farreltalk-hero-mesh min-h-screen bg-[#F8FAFC] pb-16 dark:bg-slate-950">
      <MarketingNavbar />

      <div className="mx-auto max-w-4xl px-4 pt-10">
        {/* Switcher track bahasa */}
        <div className="mb-6 flex flex-wrap gap-2">
          {LANGUAGE_LIST.map((item) => (
            <Link
              key={item.code}
              href={`/roadmap/${item.code}`}
              className={`flex min-h-[40px] items-center gap-2 rounded-2xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                item.code === lang.code
                  ? item.softBadgeClass
                  : "border-slate-200/90 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <FlagSvg code={item.code} />
              <span>{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3.5">
            <FlagSvg code={lang.code} className="h-8 w-11" />
            <div>
              <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-extrabold text-emerald-700">
                100% Gratis Selamanya · {lang.certName}
              </span>
              <h1 className="mt-1 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
                Rute Belajar {lang.name}
              </h1>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {lang.tagline} Seluruh level dari pemula murni hingga simulasi ujian akhir terbuka gratis.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {stages.map((st, idx) => (
            <div
              key={st.stage}
              className="flex flex-col justify-between gap-4 rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3B82F6] font-mono text-xs font-black text-white">
                    {idx + 1}
                  </span>
                  <h2 className="text-base font-black text-slate-900 dark:text-white">
                    {st.stage}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                    <CheckCircle size={12} weight="fill" /> 100% Gratis
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {st.summary}
                </p>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-500">
                  <Clock size={14} /> Estimasi durasi: {st.duration}
                </div>
              </div>

              <Link href={st.ctaHref} className="shrink-0">
                <Button3D variant="blue" size="sm">
                  Mulai Tahap <ArrowRight size={15} weight="bold" />
                </Button3D>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle, Globe } from "@phosphor-icons/react/dist/ssr";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { MarketingNavbar } from "@/components/layout/MarketingNavbar";

const CAREER_TRACKS = [
  {
    code: "ko",
    country: "Korea Selatan",
    program: "EPS-TOPIK G to G (Manufaktur, Perikanan, Konstruksi)",
    requirement: "Lulus Ujian EPS-TOPIK CBT (20 Reading + 20 Listening, 50 menit)",
    highlights: [
      "Program resmi pemerintah (BP2MI & HRD Korea)",
      "Materi rambu K3 pabrik, alat pelindung diri, dan percakapan kerja 100% gratis",
      "Simulasi CBT penuh dengan batas putar audio 2x seperti ujian asli",
    ],
    roadmapHref: "/roadmap/ko",
    examHref: "/exam/ko/EPS_TOPIK_CBT",
  },
  {
    code: "ja",
    country: "Jepang",
    program: "Tokutei Ginou (SSW) & Magang Teknik",
    requirement: "Minimal JLPT N4 / JFT-Basic A2 (Hingga N1 terbuka gratis)",
    highlights: [
      "Kana Studio (Hiragana & Katakana) + kurikulum JLPT N5 sampai N1 gratis",
      "Latihan tata bahasa percakapan tempat kerja Jepang",
      "SRS Flashcard kosakata industri",
    ],
    roadmapHref: "/roadmap/ja",
    examHref: "/curriculum/ja",
  },
  {
    code: "de",
    country: "Jerman",
    program: "Ausbildung & Tenaga Kesehatan",
    requirement: "Goethe-Zertifikat B1 - B2",
    highlights: [
      "Fonetik Umlaut (ä, ö, ü) & aturan struktur kalimat V2 Jerman",
      "Kurikulum Goethe A1 hingga C2 terbuka 100% gratis",
      "Persiapan ujian resmi Goethe-Zertifikat",
    ],
    roadmapHref: "/roadmap/de",
    examHref: "/curriculum/de",
  },
];

export default function CareerPage() {
  return (
    <div className="farreltalk-hero-mesh min-h-screen bg-[#F8FAFC] pb-16 dark:bg-slate-950">
      <MarketingNavbar />

      <div className="mx-auto max-w-5xl space-y-8 px-4 pt-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
            <Briefcase size={14} weight="fill" /> Panduan Karier &amp; Kerja Luar Negeri · 100% Gratis
          </span>
          <h1 className="mt-3 text-3xl font-black text-slate-900 dark:text-white md:text-4xl">
            Siapkan Bahasa untuk Program Kerja Resmi Luar Negeri
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Seluruh modul persiapan ujian kerja luar negeri (termasuk EPS-TOPIK CBT Korea dan JLPT Jepang) dapat diakses gratis selamanya tanpa biaya langganan.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {CAREER_TRACKS.map((track) => (
            <div
              key={track.program}
              className="flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0284C7]">
                  <FlagSvg code={track.code} />
                  <span>{track.country}</span>
                </div>
                <h2 className="mt-2 text-lg font-black text-slate-900 dark:text-white">
                  {track.program}
                </h2>
                <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Target: {track.requirement}
                </div>
                <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {track.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle
                        size={16}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#059669]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <Link href={track.examHref}>
                  <Button3D variant="blue" fullWidth size="sm">
                    Mulai Persiapan <ArrowRight size={15} weight="bold" />
                  </Button3D>
                </Link>
                <Link href={track.roadmapHref}>
                  <Button3D variant="white" fullWidth size="sm">
                    <Globe size={15} weight="bold" /> Lihat Rute Belajar
                  </Button3D>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, SpeakerHigh, XCircle } from "@phosphor-icons/react";
import { speakText } from "@/lib/speech";
import { audioService } from "@/lib/audio-service";
import { Button3D } from "@/components/ui/Button3D";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { PageBackHeader } from "@/components/layout/PageBackHeader";

interface PinyinScriptItem {
  id: string;
  category: "PINYIN_INITIAL" | "PINYIN_FINAL";
  glyph: string;
  name: string;
  romanization: string;
  pronunciationTip: string;
}

const TONES = [
  {
    tone: "Nada 1 (Datar Tinggi)",
    mark: "mā",
    hanzi: "妈",
    meaning: "Ibu",
    contour: "55 ────",
    tip: "Suara tinggi, stabil, dan datar tanpa turun.",
  },
  {
    tone: "Nada 2 (Naik)",
    mark: "má",
    hanzi: "麻",
    meaning: "Rami / kebas",
    contour: "35 ↗",
    tip: "Naik cepat seperti nada bertanya 'Hah?' dalam bahasa Indonesia.",
  },
  {
    tone: "Nada 3 (Turun-Naik)",
    mark: "mǎ",
    hanzi: "马",
    meaning: "Kuda",
    contour: "214 ↘↗",
    tip: "Turun rendah ke tenggorokan lalu sedikit melengkung naik.",
  },
  {
    tone: "Nada 4 (Turun Tajam)",
    mark: "mà",
    hanzi: "骂",
    meaning: "Memarahi",
    contour: "51 ↘",
    tip: "Tegas, pendek, dan jatuh tajam seperti perintah 'Jangan!'.",
  },
  {
    tone: "Nada Netral (Qing Sheng)",
    mark: "ma",
    hanzi: "吗",
    meaning: "Partikel tanya ('...kah?')",
    contour: "Ringan · Pendek",
    tip: "Diucapkan ringan, singkat, dan tanpa penekanan nada di akhir kalimat.",
  },
];

const TONE_QUIZ = [
  {
    id: "q1",
    hanzi: "妈",
    prompt: "Dengarkan audio lalu tebak nada yang tepat untuk arti 'Ibu':",
    options: ["mā (Nada 1 - Datar)", "mǎ (Nada 3 - Turun Naik)", "mà (Nada 4 - Tajam)"],
    correctIdx: 0,
  },
  {
    id: "q2",
    hanzi: "你好",
    prompt: "Frasa sapaan '你好' (Halo) memiliki kombinasi pinyin...",
    options: ["nī hāo", "nǐ hǎo", "nì hào"],
    correctIdx: 1,
  },
  {
    id: "q3",
    hanzi: "吗",
    prompt: "Partikel tanya di akhir kalimat (contoh: 你好吗?) memakai...",
    options: ["Nada 2 (má)", "Nada 4 (mà)", "Nada Netral (ma)"],
    correctIdx: 2,
  },
  {
    id: "q4",
    hanzi: "谢谢",
    prompt: "Ungkapan terima kasih '谢谢' memiliki kontur nada...",
    options: ["xièxie (Nada 4 + Netral)", "xiéxié (Nada 2 + Nada 2)", "xiēxiē (Nada 1 + Nada 1)"],
    correctIdx: 0,
  },
];

export default function PinyinStudioPage() {
  const [quizAns, setQuizAns] = useState<Record<string, number>>({});

  const { data } = useQuery<{ items: PinyinScriptItem[] }>({
    queryKey: ["scripts", "zh"],
    queryFn: async () => {
      const res = await fetch("/api/scripts/zh");
      const json = await res.json();
      return json.data;
    },
  });

  const allScripts = data?.items ?? [];
  const initials = allScripts.filter((s) => s.category === "PINYIN_INITIAL");
  const finals = allScripts.filter((s) => s.category === "PINYIN_FINAL");

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum/zh" },
          { label: "Pinyin & Nada Studio" },
        ]}
      />

      <div className="flex items-center gap-3">
        <FlagSvg code="zh" className="h-6 w-9" />
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Pinyin &amp; Nada Studio (HSK 1-6)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Kuasai 23 Konsonan Awal (Shengmu), 24 Vokal Akhir (Yunmu), 4 Nada + Nada Netral Mandarin.
          </p>
        </div>
      </div>

      <Tabs defaultValue="tones">
        <TabsList>
          <TabsTrigger value="tones">4 Nada + Netral</TabsTrigger>
          <TabsTrigger value="initials">
            Initials &amp; Finals ({allScripts.length || 47})
          </TabsTrigger>
          <TabsTrigger value="quiz">Latihan Nada</TabsTrigger>
        </TabsList>

        {/* TAB 1: 4 Nada + Nada Netral */}
        <TabsContent value="tones">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TONES.map((t) => (
              <div
                key={t.mark}
                className="flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-extrabold text-red-700">
                    {t.tone}
                  </span>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-chinese text-4xl font-black text-slate-900 dark:text-white">
                      {t.hanzi}
                    </span>
                    <span className="font-mono text-xl font-bold text-red-600">
                      {t.mark}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-slate-500">
                    {t.contour} · {t.meaning}
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    {t.tip}
                  </p>
                </div>
                <Button3D
                  variant="rose"
                  size="sm"
                  fullWidth
                  className="mt-4"
                  onClick={() =>
                    speakText(t.hanzi, { lang: "zh-CN", rate: 0.85 })
                  }
                >
                  <SpeakerHigh size={16} weight="fill" /> Dengar Nada
                </Button3D>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* TAB 2: 23 Initials & 24 Finals dari Database */}
        <TabsContent value="initials">
          <div className="space-y-6">
            <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Konsonan Awal — Shengmu ({initials.length} Lengkap)
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {initials.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      speakText(item.glyph, { lang: "zh-CN", rate: 0.85 });
                    }}
                    className="rounded-2xl border-2 border-slate-200/90 bg-slate-50 p-3.5 text-left transition hover:border-red-400 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-black text-red-600">
                        {item.glyph}-
                      </span>
                      <SpeakerHigh size={16} weight="fill" className="text-slate-400" />
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      {item.name}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.pronunciationTip}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Vokal Akhir — Yunmu ({finals.length} Lengkap)
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {finals.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioService.playPop();
                      speakText(item.glyph, { lang: "zh-CN", rate: 0.85 });
                    }}
                    className="rounded-2xl border-2 border-slate-200/90 bg-slate-50 p-3.5 text-left transition hover:border-red-400 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-lg font-black text-red-600">
                        -{item.glyph}
                      </span>
                      <SpeakerHigh size={16} weight="fill" className="text-slate-400" />
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      {item.name}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.pronunciationTip}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: Latihan Membedakan Nada */}
        <TabsContent value="quiz">
          <div className="space-y-4">
            {TONE_QUIZ.map((q, idx) => {
              const picked = quizAns[q.id];
              const answered = picked !== undefined;
              const isRight = picked === q.correctIdx;
              return (
                <div
                  key={q.id}
                  className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      {idx + 1}. {q.prompt}
                    </div>
                    <Button3D
                      variant="rose"
                      size="xs"
                      onClick={() =>
                        speakText(q.hanzi, { lang: "zh-CN", rate: 0.85 })
                      }
                    >
                      <SpeakerHigh size={14} weight="fill" /> Putar ({q.hanzi})
                    </Button3D>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-3">
                    {q.options.map((opt, optIdx) => {
                      const chosen = picked === optIdx;
                      const correct = optIdx === q.correctIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (optIdx === q.correctIdx) audioService.playSuccess();
                            else audioService.playError();
                            setQuizAns((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className={`flex min-h-[44px] items-center justify-between rounded-xl border-2 px-3.5 py-2 text-left text-xs font-bold transition ${
                            answered && correct
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                              : chosen && !correct
                              ? "border-rose-600 bg-rose-50 text-rose-800"
                              : "border-slate-200 bg-slate-50 text-slate-800 hover:border-red-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                          }`}
                        >
                          <span>{opt}</span>
                          {answered && correct && (
                            <CheckCircle size={16} weight="fill" className="text-emerald-600" />
                          )}
                          {chosen && !correct && (
                            <XCircle size={16} weight="fill" className="text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p
                      className={`mt-2 text-xs font-bold ${
                        isRight ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {isRight
                        ? "Tepat sekali! Telingamu sudah peka membedakan kontur nada."
                        : "Belum tepat — dengarkan sekali lagi kontur nadanya."}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

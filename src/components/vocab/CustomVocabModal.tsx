"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { PlusCircle, Sparkle, UserPlus, X } from "@phosphor-icons/react";
import {
  getLanguageConfig,
  LANGUAGE_LIST,
  type SupportedLanguageCode,
} from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { audioService } from "@/lib/audio-service";

interface CustomVocabModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultLangCode: string;
  isGuest: boolean;
  onCreated?: () => void;
}

const POS_OPTIONS = [
  { value: "", label: "Pilih kelas kata (opsional)" },
  { value: "noun", label: "Kata Benda (Noun)" },
  { value: "verb", label: "Kata Kerja (Verb)" },
  { value: "adjective", label: "Kata Sifat (Adjective)" },
  { value: "adverb", label: "Kata Keterangan (Adverb)" },
  { value: "phrase", label: "Frasa / Ungkapan" },
];

export function CustomVocabModal({
  open,
  onOpenChange,
  defaultLangCode,
  isGuest,
  onCreated,
}: CustomVocabModalProps) {
  const queryClient = useQueryClient();
  const [langCode, setLangCode] = useState<SupportedLanguageCode>(
    getLanguageConfig(defaultLangCode).code
  );
  const [front, setFront] = useState("");
  const [reading, setReading] = useState("");
  const [meaning, setMeaning] = useState("");
  const [topic, setTopic] = useState("Kosakata Pribadi");
  const [pos, setPos] = useState("");
  const [exampleSentence, setExampleSentence] = useState("");
  const [exampleMeaning, setExampleMeaning] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setLangCode(getLanguageConfig(defaultLangCode).code);
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [open, defaultLangCode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const activeLang = getLanguageConfig(langCode);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!front.trim() || !meaning.trim()) {
      setErrorMsg("Isi kata utama dan arti bahasa Indonesia terlebih dahulu.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/custom-vocab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          languageCode: langCode,
          front: front.trim(),
          reading: reading.trim() || null,
          meaning: meaning.trim(),
          topic: topic.trim() || "Kosakata Pribadi",
          pos: pos || null,
          exampleSentence: exampleSentence.trim() || null,
          exampleMeaning: exampleMeaning.trim() || null,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMsg(json?.error?.message ?? "Gagal menyimpan kosakata pribadi.");
        return;
      }

      audioService.playSuccess();
      setSuccessMsg(
        json.data?.message ??
          "Kosakata berhasil ditambahkan dan masuk ke antrean SRS!"
      );
      setFront("");
      setReading("");
      setMeaning("");
      setExampleSentence("");
      setExampleMeaning("");

      queryClient.invalidateQueries({ queryKey: ["flashcards"] });
      queryClient.invalidateQueries({ queryKey: ["dictionary"] });
      queryClient.invalidateQueries({ queryKey: ["srs-due"] });
      queryClient.invalidateQueries({ queryKey: ["me"] });
      onCreated?.();
    } catch {
      setErrorMsg("Terjadi gangguan jaringan. Coba ulangi beberapa saat lagi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-vocab-modal-title"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="custom-vocab-modal-title"
              className="flex items-center gap-2 text-lg font-black text-slate-900 dark:text-white"
            >
              <Sparkle size={20} weight="fill" className="text-[#2563EB]" />
              <span>Tambah Kosakata Pribadi (+ SRS)</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Kartu buatanmu otomatis masuk ke antrean Ulasan SRS SM-2 harian.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Tutup modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {isGuest ? (
          <div className="mt-5 space-y-4 rounded-2xl border-2 border-blue-200 bg-blue-50/80 p-4 dark:border-blue-800 dark:bg-blue-950/40">
            <p className="text-sm font-bold text-blue-900 dark:text-blue-100">
              Buat akun gratis terlebih dahulu agar kosakata pribadi dan jadwal
              ulasan SRS kamu tersimpan aman di akunmu.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/register" prefetch={true} onClick={() => onOpenChange(false)}>
                <Button3D variant="blue" size="sm">
                  <UserPlus size={16} weight="bold" /> Daftar Gratis Sekarang
                </Button3D>
              </Link>
              <Button3D
                variant="white"
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Nanti Saja
              </Button3D>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            {/* Bahasa */}
            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                Bahasa Target
              </label>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGE_LIST.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLangCode(l.code)}
                    className={`flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-xs font-extrabold transition ${
                      langCode === l.code
                        ? l.softBadgeClass
                        : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <FlagSvg code={l.code} />
                    <span>{l.name.replace("Bahasa ", "")}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Kata utama + Bacaan */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  Kata / Frasa ({activeLang.name.replace("Bahasa ", "")}) *
                </label>
                <input
                  type="text"
                  required
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  placeholder={
                    langCode === "ko"
                      ? "mis. 도서관"
                      : langCode === "ja"
                      ? "mis. 図書館"
                      : langCode === "zh"
                      ? "mis. 图书馆"
                      : langCode === "de"
                      ? "mis. die Bibliothek"
                      : langCode === "fr"
                      ? "mis. la bibliothèque"
                      : "mis. library"
                  }
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  {activeLang.supportsRomanizationToggle
                    ? "Cara Baca / Romanisasi / Pinyin"
                    : "IPA / Catatan Pelafalan (opsional)"}
                </label>
                <input
                  type="text"
                  value={reading}
                  onChange={(e) => setReading(e.target.value)}
                  placeholder={
                    langCode === "ko"
                      ? "do-seo-gwan"
                      : langCode === "ja"
                      ? "としょかん (toshokan)"
                      : langCode === "zh"
                      ? "tú shū guǎn"
                      : "/ˈlaɪbreri/"
                  }
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {/* Arti Indonesia */}
            <div>
              <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                Arti Bahasa Indonesia *
              </label>
              <input
                type="text"
                required
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
                placeholder="mis. Perpustakaan"
                className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {/* Tema + Kelas Kata */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  Tema / Kategori
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Kosakata Pribadi"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  Kelas Kata
                </label>
                <select
                  value={pos}
                  onChange={(e) => setPos(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {POS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Contoh Kalimat */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  Contoh Kalimat (opsional)
                </label>
                <input
                  type="text"
                  value={exampleSentence}
                  onChange={(e) => setExampleSentence(e.target.value)}
                  placeholder="Kalimat contoh dalam bahasa target"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  Terjemahan Contoh (opsional)
                </label>
                <input
                  type="text"
                  value={exampleMeaning}
                  onChange={(e) => setExampleMeaning(e.target.value)}
                  placeholder="Arti contoh kalimat"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                ✓ {successMsg}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button3D
                type="button"
                variant="white"
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Tutup
              </Button3D>
              <Button3D type="submit" variant="blue" size="sm" disabled={saving}>
                <PlusCircle size={16} weight="bold" />
                {saving ? "Menyimpan..." : "Simpan & Masukkan ke SRS"}
              </Button3D>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Sparkle } from "@phosphor-icons/react";
import { LANGUAGE_LIST } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

export default function PlacementHubPage() {
  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Tes Penempatan" },
        ]}
      />

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
          <Sparkle size={14} weight="fill" /> Adaptif · 3-5 Menit · 100% Gratis
        </span>
        <h1 className="flex items-center gap-2.5 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          <Compass size={30} weight="fill" className="text-[#2563EB]" />
          <span>Tes Penempatan Level Adaptif</span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Sudah punya dasar bahasa? Pilih bahasa di bawah ini untuk mengetahui level paling pas agar kamu tidak perlu mengulang dari awal.
        </p>
      </div>

      <MascotBubble
        mood="idle"
        compact
        message="Tes ini terdiri dari maksimal 10 soal bertingkat (Pemula → Dasar-Menengah → Menengah). Jika tahap dasar masih terlalu menantang, tes otomatis berhenti lebih awal agar langsung cocok dengan fondasimu!"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGE_LIST.map((lang) => (
          <div
            key={lang.code}
            className="flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <FlagSvg code={lang.code} className="h-6 w-9" />
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold",
                    lang.softBadgeClass
                  )}
                >
                  {lang.certName}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-black text-slate-900 dark:text-white">
                {lang.name}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Uji cepat level {lang.allLevels.slice(0, 3).join(", ")} untuk rekomendasi jalur belajar instan.
              </p>
            </div>

            <Link
              href={`/placement/${lang.code}`}
              prefetch={true}
              onClick={() => audioService.playPop()}
              className="mt-5 block"
            >
              <Button3D variant="blue" fullWidth size="sm">
                Mulai Tes Penempatan <ArrowRight size={15} weight="bold" />
              </Button3D>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { LANGUAGE_LIST, type SupportedLanguageCode } from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { updateGuestState } from "@/lib/guest-store";
import { audioService } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

export default function CoursesPage() {
  const { status } = useSession();
  const queryClient = useQueryClient();

  const handleSyncLanguage = (code: SupportedLanguageCode) => {
    audioService.playPop();
    updateGuestState({ activeLangCode: code });
    if (status === "authenticated") {
      fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeLangCode: code }),
      })
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ["me"] });
          queryClient.invalidateQueries({ queryKey: ["curriculum"] });
        })
        .catch(() => {});
    }
  };

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Semua Bahasa" },
        ]}
      />

      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
          Pilih Jalur Bahasa (100% Gratis Semua Level)
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Ganti jalur bahasa aktifmu kapan saja. Seluruh level pemula hingga ujian sertifikasi mahir terbuka gratis.
        </p>
      </div>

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
                {lang.name}{" "}
                <span className="text-sm font-bold text-slate-400">
                  ({lang.nativeName})
                </span>
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {lang.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {lang.allLevels.map((lvl) => (
                  <span
                    key={lvl}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle size={11} weight="fill" className="text-[#059669]" />
                    {lvl}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Link
                href={`/curriculum/${lang.code}`}
                prefetch={true}
                onClick={() => handleSyncLanguage(lang.code)}
                className="block"
              >
                <Button3D variant="blue" fullWidth size="sm">
                  Mulai Jalur Ini <ArrowRight size={15} weight="bold" />
                </Button3D>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

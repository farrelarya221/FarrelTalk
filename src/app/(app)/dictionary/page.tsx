"use client";

import React from "react";
import Link from "next/link";
import { BookOpenText, Cards } from "@phosphor-icons/react";
import { DictionaryWorkbench } from "@/components/dictionary/DictionaryWorkbench";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Button3D } from "@/components/ui/Button3D";
import { useGuestState } from "@/lib/guest-store";

export default function DictionaryPage() {
  const guest = useGuestState();

  return (
    <div className="space-y-6">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum" },
          { label: "Kamus Mini & SRS" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            <BookOpenText size={30} weight="fill" className="text-[#2563EB]" />
            <span>Kamus Mini &amp; Bookmark SRS</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Cari kosakata, catatan pelafalan/Batchim, dan pola tata bahasa dari 6 bahasa — lalu masukkan langsung ke antrean SRS harian dalam 1 klik.
          </p>
        </div>

        <Link href="/review" prefetch={true}>
          <Button3D variant="blue" size="sm">
            <Cards size={16} weight="fill" /> Buka Ulasan SRS
          </Button3D>
        </Link>
      </div>

      <DictionaryWorkbench initialLang={guest.activeLangCode || "ko"} />
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowSquareOut, BookOpenText, X } from "@phosphor-icons/react";
import { DictionaryWorkbench } from "@/components/dictionary/DictionaryWorkbench";
import { Button3D } from "@/components/ui/Button3D";

export function QuickDictionaryModal({
  open,
  onOpenChange,
  activeLangCode,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  activeLangCode: string;
}) {
  const pathname = usePathname();
  const isExamRoute = pathname.startsWith("/exam");

  // Tutup otomatis & nonaktifkan Ctrl+K di seluruh rute /exam/*
  useEffect(() => {
    if (isExamRoute && open) {
      onOpenChange(false);
    }
  }, [isExamRoute, open, onOpenChange]);

  useEffect(() => {
    if (isExamRoute) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExamRoute, open, onOpenChange]);

  if (isExamRoute || !open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kamus Mini FarrelTalk"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/50 px-3 pt-14 backdrop-blur-xs sm:px-6"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-slate-200 bg-[#F8FAFC] shadow-2xl dark:border-slate-700 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
            <BookOpenText size={20} weight="fill" className="text-[#2563EB]" />
            <span>Kamus Mini &amp; Simpan SRS</span>
            <kbd className="hidden rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-500 sm:inline">
              ESC
            </kbd>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dictionary"
              prefetch={true}
              onClick={() => onOpenChange(false)}
            >
              <Button3D variant="white" size="xs">
                <ArrowSquareOut size={14} weight="bold" /> Halaman Penuh
              </Button3D>
            </Link>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Tutup kamus"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X size={18} weight="bold" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          <DictionaryWorkbench
            initialLang={activeLangCode}
            compact
            onNavigate={() => onOpenChange(false)}
          />
        </div>
      </div>
    </div>
  );
}

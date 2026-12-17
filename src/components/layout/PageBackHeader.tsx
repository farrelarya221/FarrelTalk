"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CaretRight } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { audioService } from "@/lib/audio-service";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBackHeaderProps {
  backHref?: string;
  backLabel?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBackHeader({
  backHref = "/",
  backLabel = "Kembali ke Dashboard",
  breadcrumbs,
}: PageBackHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link
        href={backHref}
        prefetch={true}
        onClick={() => audioService.playPop()}
        className="inline-flex"
      >
        <Button3D
          variant="white"
          size="sm"
          className="min-h-[40px] px-3.5 text-xs font-extrabold"
        >
          <ArrowLeft size={16} weight="bold" />
          <span>{backLabel}</span>
        </Button3D>
      </Link>

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && (
                <CaretRight
                  size={12}
                  weight="bold"
                  className="shrink-0 text-slate-400"
                />
              )}
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  prefetch={true}
                  className="rounded-md px-1 py-0.5 transition hover:text-[#2563EB] dark:hover:text-sky-400"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  className={
                    isLast
                      ? "font-extrabold text-slate-900 dark:text-white"
                      : undefined
                  }
                >
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}

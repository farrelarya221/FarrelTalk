"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import HangulStudio, { type JamoItem } from "@/modules/languages/ko/HangulStudio";
import { PageBackHeader } from "@/components/layout/PageBackHeader";
import { Skeleton } from "@/components/ui/Skeleton";

interface HangulResponse {
  items: JamoItem[];
  summary: {
    total: number;
    practicedCount: number;
    masteredCount: number;
  };
}

export default function HangulPage() {
  const params = useParams<{ script?: string[] }>();
  const queryClient = useQueryClient();

  const tabParam = params?.script?.[0];
  const initialTab =
    tabParam === "builder" || tabParam === "batchim" ? tabParam : "jamo";

  const { data, isLoading } = useQuery<HangulResponse>({
    queryKey: ["scripts", "hangul"],
    queryFn: async () => {
      const res = await fetch("/api/scripts/hangul");
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message ?? "Gagal memuat data Hangul.");
      }
      return json.data;
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 15 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PageBackHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Kurikulum", href: "/curriculum/ko" },
          { label: "Hangul Studio" },
        ]}
      />

      {data?.summary && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 dark:border-sky-900 dark:bg-sky-950/40">
          <div className="text-xs font-bold text-sky-900 dark:text-sky-200">
            Progres 40 Jamo Hangul:{" "}
            <span className="font-mono text-sm font-extrabold">
              {data.summary.practicedCount} / {data.summary.total}
            </span>{" "}
            karakter sudah dilatih
          </div>
          <div className="h-2.5 w-44 overflow-hidden rounded-full bg-sky-200 dark:bg-sky-900">
            <div
              className="h-full rounded-full bg-sky-600 transition-all"
              style={{
                width: `${
                  data.summary.total > 0
                    ? Math.round(
                        (data.summary.practicedCount / data.summary.total) * 100
                      )
                    : 0
                }%`,
              }}
            />
          </div>
        </div>
      )}

      <HangulStudio
        jamoList={data?.items ?? []}
        initialTab={initialTab}
        onProgressSaved={() => {
          queryClient.invalidateQueries({ queryKey: ["scripts", "hangul"] });
          queryClient.invalidateQueries({ queryKey: ["me"] });
        }}
      />
    </div>
  );
}

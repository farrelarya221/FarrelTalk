import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CurriculumLoading() {
  return (
    <div className="space-y-5">
      {/* Bar tombol kembali & breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-10 w-48 rounded-2xl" />
        <Skeleton className="h-5 w-52 rounded-full" />
      </div>

      {/* Course switcher pills */}
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <Skeleton key={idx} className="h-10 w-24 rounded-2xl" />
        ))}
      </div>

      {/* 2 kolom utama */}
      <div className="grid gap-6 lg:grid-cols-[1fr_296px]">
        <div className="space-y-4">
          <Skeleton className="h-40 w-full rounded-3xl" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24 rounded-2xl" />
            <Skeleton className="h-10 w-24 rounded-2xl" />
            <Skeleton className="h-10 w-28 rounded-2xl" />
          </div>
          <Skeleton className="h-56 w-full rounded-2xl" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-36 w-full rounded-2xl" />
          <Skeleton className="h-36 w-full rounded-2xl" />
          <Skeleton className="h-36 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

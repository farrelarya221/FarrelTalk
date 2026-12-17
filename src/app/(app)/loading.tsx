import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";

export default function AppGroupLoading() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-10 w-48 rounded-2xl" />
        <Skeleton className="h-6 w-44 rounded-full" />
      </div>
      <Skeleton className="h-28 w-full rounded-3xl" />
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <Skeleton className="h-44 w-full rounded-3xl" />
      </div>
    </div>
  );
}

import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";

export default function PlacementLoading() {
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-10 w-48 rounded-2xl" />
        <Skeleton className="h-5 w-44 rounded-full" />
      </div>
      <Skeleton className="h-24 w-full rounded-3xl" />
      <Skeleton className="h-72 w-full rounded-3xl" />
    </div>
  );
}

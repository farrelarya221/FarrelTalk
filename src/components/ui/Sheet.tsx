"use client";

import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent({
  side = "bottom",
  title,
  description,
  className,
  children,
}: {
  side?: "bottom" | "right" | "left";
  title?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const sideClasses = {
    bottom:
      "inset-x-0 bottom-0 max-h-[88vh] rounded-t-3xl border-t border-slate-200 dark:border-slate-700",
    right:
      "inset-y-0 right-0 w-full max-w-md border-l border-slate-200 dark:border-slate-700",
    left: "inset-y-0 left-0 w-full max-w-xs border-r border-slate-200 dark:border-slate-700",
  };

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs" />
      <DialogPrimitive.Content
        data-lenis-prevent
        className={cn(
          "fixed z-50 overflow-y-auto bg-[var(--bg-surface)] p-5 shadow-2xl focus:outline-none",
          sideClasses[side],
          className
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && (
              <DialogPrimitive.Title className="text-lg font-extrabold text-slate-900 dark:text-slate-50">
                {title}
              </DialogPrimitive.Title>
            )}
            {description && (
              <DialogPrimitive.Description className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
          <DialogPrimitive.Close
            aria-label="Tutup panel"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={20} weight="bold" />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

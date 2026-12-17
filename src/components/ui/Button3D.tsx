"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { triggerHaptic } from "@/lib/haptics";
import { audioService } from "@/lib/audio-service";

export type Button3DVariant =
  | "blue"
  | "cyan"
  | "emerald"
  | "amber"
  | "rose"
  | "dark"
  | "white"
  | "ghost"
  // Alias kompatibilitas
  | "primary"
  | "success"
  | "danger"
  | "secondary";

export type Button3DSize = "xs" | "sm" | "md" | "lg";

export interface Button3DProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Button3DVariant;
  size?: Button3DSize;
  fullWidth?: boolean;
  haptic?: boolean;
  silent?: boolean;
}

const VARIANT_CLASSES: Record<Button3DVariant, string> = {
  blue: "bg-[#3B82F6] hover:bg-[#2563EB] active:bg-[#1D4ED8] text-white shadow-[0_4px_0_0_#1D4ED8]",
  primary:
    "bg-[#3B82F6] hover:bg-[#2563EB] active:bg-[#1D4ED8] text-white shadow-[0_4px_0_0_#1D4ED8]",
  cyan: "bg-[#0284C7] hover:bg-[#38BDF8] text-white shadow-[0_5px_0_0_#0369A1]",
  emerald:
    "bg-[#059669] hover:bg-[#10B981] text-white shadow-[0_5px_0_0_#047857]",
  success:
    "bg-[#059669] hover:bg-[#10B981] text-white shadow-[0_5px_0_0_#047857]",
  amber:
    "bg-[#D97706] hover:bg-[#F59E0B] text-white shadow-[0_5px_0_0_#B45309]",
  rose: "bg-[#E11D48] hover:bg-[#F43F5E] text-white shadow-[0_5px_0_0_#BE123C]",
  danger:
    "bg-[#E11D48] hover:bg-[#F43F5E] text-white shadow-[0_5px_0_0_#BE123C]",
  dark: "bg-[#0F172A] hover:bg-[#1E293B] text-white border border-white/10 shadow-[0_5px_0_0_#020617]",
  white:
    "bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 shadow-[0_4px_0_0_#CBD5E1] dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 dark:border-slate-700 dark:shadow-[0_4px_0_0_#334155]",
  secondary:
    "bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 shadow-[0_4px_0_0_#CBD5E1] dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 dark:border-slate-700 dark:shadow-[0_4px_0_0_#334155]",
  ghost:
    "bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100 shadow-none dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800",
};

const SIZE_CLASSES: Record<Button3DSize, string> = {
  xs: "min-h-[28px] text-[10px] px-2.5 py-1 rounded-xl",
  sm: "min-h-[38px] text-xs px-4 py-2 rounded-2xl",
  md: "min-h-[48px] text-sm px-6 py-3 rounded-2xl",
  lg: "min-h-[54px] text-sm sm:text-base px-7 py-3.5 rounded-2xl",
};

export const Button3D = React.forwardRef<HTMLButtonElement, Button3DProps>(
  (
    {
      variant = "blue",
      size = "md",
      fullWidth = false,
      haptic = true,
      silent = false,
      className,
      onClick,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      if (haptic) triggerHaptic(10);
      if (!silent) audioService.playPop();
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-black tracking-wide uppercase rounded-2xl transition-all duration-150 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed enabled:active:translate-y-1 enabled:active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button3D.displayName = "Button3D";

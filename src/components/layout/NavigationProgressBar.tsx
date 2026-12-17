"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Progress bar navigasi ultra-ringan di bagian paling atas viewport.
 * Langsung bereaksi (<16ms) saat pengguna mengklik tautan internal Next.js
 * dan otomatis selesai saat rute baru telah ter-render.
 */
export function NavigationProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickleRef = useRef<number | null>(null);
  const hideRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (trickleRef.current !== null) {
      window.clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (hideRef.current !== null) {
      window.clearTimeout(hideRef.current);
      hideRef.current = null;
    }
  };

  // Selesaikan bar segera ketika pathname atau query berubah
  useEffect(() => {
    clearTimers();
    if (!visible) return;
    setProgress(100);
    hideRef.current = window.setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 180);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  // Deteksi klik tautan internal secara global agar umpan balik visual instan
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        const currentUrl = window.location.pathname + window.location.search;
        const nextUrl = dest.pathname + dest.search;
        if (currentUrl === nextUrl) return;

        clearTimers();
        setVisible(true);
        setProgress(24);

        trickleRef.current = window.setInterval(() => {
          setProgress((prev) => {
            if (prev >= 88) return prev;
            return prev + Math.max(2, (88 - prev) * 0.18);
          });
        }, 120);

        // Fail-safe jika navigasi dibatalkan
        hideRef.current = window.setTimeout(() => {
          clearTimers();
          setVisible(false);
          setProgress(0);
        }, 8000);
      } catch {
        // Abaikan URL tidak valid
      }
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#0284C7] shadow-[0_0_8px_rgba(37,99,235,0.65)] transition-[width] duration-150 ease-out"
        style={{ width: `${Math.min(100, progress)}%` }}
      />
    </div>
  );
}

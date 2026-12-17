"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DownloadSimple, Export, X } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { audioService } from "@/lib/audio-service";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "farreltalk_pwa_dismiss_until";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function PwaInstallPrompt() {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  // DILARANG muncul di /learn/* maupun /exam/* — hanya tampil di Dashboard (/) & /curriculum
  const isAllowedRoute =
    pathname === "/" ||
    pathname === "/curriculum" ||
    pathname.startsWith("/curriculum/");

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Cek apakah sudah dalam mode standalone PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    if (isStandalone) return;

    // Cek masa tunda dismiss 7 hari
    try {
      const until = Number(window.localStorage.getItem(DISMISS_KEY) ?? "0");
      if (until > Date.now()) {
        setDismissed(true);
        return;
      }
      setDismissed(false);
    } catch {
      setDismissed(false);
    }

    // Deteksi iOS Safari (iPhone/iPad)
    const ua = window.navigator.userAgent;
    const ios =
      /iPad|iPhone|iPod/.test(ua) &&
      !(window as Window & { MSStream?: unknown }).MSStream;
    if (ios) {
      setIsIosSafari(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
    };
  }, []);

  if (!isAllowedRoute || dismissed) return null;
  if (!deferredPrompt && !isIosSafari) return null;

  const handleDismiss = () => {
    audioService.playPop();
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now() + SEVEN_DAYS_MS));
    } catch {
      // Abaikan
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    audioService.playPop();
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      audioService.playSuccess();
    }
    setDeferredPrompt(null);
    setDismissed(true);
  };

  return (
    <div className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-md lg:bottom-5 lg:left-auto lg:right-5 lg:mx-0">
      <div className="relative rounded-3xl border-2 border-blue-200/90 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Tutup banner install aplikasi"
          className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-start gap-3 pr-6">
          <FarrelTalkLogo size="sm" showWordmark={false} />
          <div className="space-y-1">
            <div className="text-sm font-black text-slate-900 dark:text-white">
              Pasang FarrelTalk di Layar Utama
            </div>
            {deferredPrompt ? (
              <>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Akses belajar lebih cepat seperti aplikasi native tanpa memenuhi memori HP.
                </p>
                <div className="pt-2">
                  <Button3D variant="blue" size="xs" onClick={handleInstall}>
                    <DownloadSimple size={15} weight="bold" /> Install FarrelTalk
                  </Button3D>
                </div>
              </>
            ) : (
              <p className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <Export size={16} weight="bold" className="mt-0.5 shrink-0 text-[#2563EB]" />
                <span>
                  Pengguna iPhone/iPad: Ketuk ikon <strong>Bagikan</strong> di bawah Safari → pilih{" "}
                  <strong>Tambah ke Layar Utama</strong>.
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

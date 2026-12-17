"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  List,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/Sheet";
import { useAudioMode } from "@/lib/audio-service";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/roadmap", label: "Rute Belajar", match: "/roadmap" },
  { href: "/curriculum", label: "Kurikulum", match: "/curriculum" },
  { href: "/career", label: "Karier", match: "/career" },
];

export function MarketingNavbar({
  showAnnouncement = false,
}: {
  showAnnouncement?: boolean;
}) {
  const pathname = usePathname();
  const { status } = useSession();
  const { isMuted, toggleMute } = useAudioMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(showAnnouncement);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAuth = status === "authenticated";

  return (
    <>
      {/* 1. Announcement Bar (Bisa ditutup) - Spesifikasi 3.1.1 */}
      {bannerVisible && (
        <div className="relative z-50 border-b border-blue-200/80 bg-[#EFF6FF] px-4 py-2 text-center text-xs font-extrabold text-[#1D4ED8] dark:border-slate-800 dark:bg-slate-900 dark:text-sky-300">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 pr-7">
            <Sparkle size={14} weight="fill" className="shrink-0 text-[#3B82F6]" />
            <span>
              Mulai belajar tanpa login · Semua bahasa &amp; level ujian 100% gratis.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Tutup pengumuman"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-blue-700/70 hover:bg-blue-100 hover:text-blue-900 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X size={14} weight="bold" />
          </button>
        </div>
      )}

      {/* 2. Sticky Transparent Glassmorphic Navbar - Spesifikasi 3.1.2 */}
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled ? "px-3 pt-2.5 sm:px-6" : "px-0 pt-0"
        )}
      >
        <div
          className={cn(
            "relative mx-auto flex items-center justify-between transition-all duration-300",
            scrolled
              ? "max-w-5xl rounded-2xl border-2 border-slate-200/80 bg-white/75 px-4 py-2.5 shadow-[0_10px_32px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/75"
              : "max-w-6xl border-2 border-transparent bg-transparent px-4 py-3.5 sm:px-6"
          )}
        >
          {/* Logo + Brand */}
          <Link
            href="/"
            prefetch={true}
            className="group flex items-center gap-2.5"
          >
            <FarrelTalkLogo size="md" />
            <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 sm:inline-block">
              100% Gratis
            </span>
          </Link>

          {/* Tautan Navigasi Tengah (Tanpa Pricing) */}
          <nav
            aria-label="Navigasi utama"
            className={cn(
              "hidden items-center gap-1 rounded-full px-2 py-1 transition-all duration-300 md:flex",
              scrolled
                ? "bg-transparent"
                : "border border-slate-200/80 bg-white/60 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/50"
            )}
          >
            {NAV_LINKS.map((item) => {
              const active = pathname.startsWith(item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-extrabold transition-all",
                    active
                      ? "bg-[#3B82F6] text-white"
                      : "text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Aksi Kanan */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Nyalakan efek suara" : "Bisukan efek suara"}
              className="hidden h-[38px] w-[38px] items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:bg-white sm:flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {isMuted ? (
                <SpeakerSlash size={18} weight="bold" />
              ) : (
                <SpeakerHigh size={18} weight="fill" />
              )}
            </button>

            {isAuth ? (
              <Link href="/curriculum" prefetch={true}>
                <Button3D variant="blue" size="sm">
                  Lanjut Belajar <ArrowRight size={14} weight="bold" />
                </Button3D>
              </Link>
            ) : (
              <>
                <Link href="/login" prefetch={true} className="hidden sm:block">
                  <Button3D variant="white" size="sm">
                    Masuk
                  </Button3D>
                </Link>
                <Link href="/register" prefetch={true} className="hidden sm:block">
                  <Button3D variant="blue" size="sm">
                    Daftar Gratis
                  </Button3D>
                </Link>
              </>
            )}

            {/* Mobile Drawer */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Buka menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-200/90 bg-white/85 text-slate-800 backdrop-blur-md md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <List size={20} weight="bold" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" title="Menu FarrelTalk">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    {NAV_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[46px] items-center justify-between rounded-xl px-4 text-sm font-extrabold text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={16} className="text-slate-400" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-col gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                    {isAuth ? (
                      <Link
                        href="/curriculum"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Button3D variant="blue" fullWidth>
                          Lanjut Belajar
                        </Button3D>
                      </Link>
                    ) : (
                      <>
                        <Link
                          href="/learn/ko-topik1-u1-salam-perkenalan"
                          onClick={() => setMobileOpen(false)}
                        >
                          <Button3D variant="emerald" fullWidth>
                            Coba Tanpa Login
                          </Button3D>
                        </Link>
                        <Link
                          href="/register"
                          onClick={() => setMobileOpen(false)}
                        >
                          <Button3D variant="blue" fullWidth>
                            Daftar Gratis
                          </Button3D>
                        </Link>
                        <Link
                          href="/login"
                          onClick={() => setMobileOpen(false)}
                        >
                          <Button3D variant="white" fullWidth>
                            Masuk
                          </Button3D>
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {scrolled && (
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6] via-[#0284C7] to-[#059669]"
            />
          )}
        </div>
      </header>
    </>
  );
}

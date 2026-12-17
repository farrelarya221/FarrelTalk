"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  BookOpenText,
  Cards,
  CaretDown,
  ChartBar,
  Check,
  Diamond,
  DotsThreeCircle,
  Exam,
  Fire,
  FirstAidKit,
  GearSix,
  Gift,
  Globe,
  Lightning,
  MagnifyingGlass,
  PenNib,
  SignOut,
  SpeakerHigh,
  SpeakerSlash,
  Target,
  TextAa,
  Trophy,
  UserPlus,
} from "@phosphor-icons/react";
import {
  getLanguageConfig,
  LANGUAGE_LIST,
  type SupportedLanguageCode,
} from "@/modules/languages/registry";
import { FlagSvg } from "@/components/ui/FlagSvg";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { QuickDictionaryModal } from "@/components/dictionary/QuickDictionaryModal";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/Sheet";
import { audioService, useAudioMode } from "@/lib/audio-service";
import {
  computeXpLevelProgress,
  updateGuestState,
  useGuestState,
} from "@/lib/guest-store";
import { cn } from "@/lib/cn";

export interface MePayload {
  isGuest: boolean;
  user: {
    id: string;
    email: string;
    name: string | null;
    activeLangCode: string;
    dailyGoalMins: number;
    xpTotal: number;
    gems: number;
    streakCount: number;
    streakFreeze: number;
  } | null;
  stats: {
    dueSrsCount: number;
    unresolvedMistakesCount: number;
    completedLessonsCount: number;
    todayXp: number;
    dailyXpTarget: number;
  };
}

export function AppShell({
  children,
  initialLangCode = "ko",
  isServerGuest = false,
}: {
  children: React.ReactNode;
  initialLangCode?: string;
  isServerGuest?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const guest = useGuestState();
  const { isMuted, toggleMute } = useAudioMode();

  const [moreOpen, setMoreOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [xpPopoverOpen, setXpPopoverOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dictOpen, setDictOpen] = useState(false);
  const [, startTransition] = useTransition();

  const headerRef = useRef<HTMLDivElement | null>(null);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
        setXpPopoverOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Sembunyikan sidebar & bottom navigation di /learn/:id dan /exam/:lang/:level
  const isDistractionFree =
    pathname.startsWith("/learn/") ||
    /^\/exam\/[^/]+\/[^/]+/.test(pathname);

  const { data } = useQuery<MePayload | null>({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await fetch("/api/user/me");
      if (!res.ok) return null;
      const json = await res.json();
      return json.success ? json.data : null;
    },
  });

  if (isDistractionFree) {
    return <main className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950">{children}</main>;
  }

  const isGuest = data ? data.isGuest : isServerGuest;
  const activeLangCode = isGuest
    ? guest.activeLangCode
    : data?.user?.activeLangCode ?? initialLangCode;
  const activeLang = getLanguageConfig(activeLangCode);

  const dueSrsCount = data?.stats?.dueSrsCount ?? 0;
  const mistakesCount = data?.stats?.unresolvedMistakesCount ?? 0;
  const streakCount = isGuest
    ? guest.streakCount
    : data?.user?.streakCount ?? 0;
  const xpTotal = isGuest ? guest.xpTotal : data?.user?.xpTotal ?? 0;
  const gemsCount = isGuest ? guest.gems : data?.user?.gems ?? 25;
  const xpLevel = computeXpLevelProgress(xpTotal);

  const handleSelectLanguage = (code: SupportedLanguageCode) => {
    audioService.playPop();
    setLangMenuOpen(false);
    updateGuestState({ activeLangCode: code });

    // Jalankan navigasi secara instan tanpa menunggu round-trip PATCH profil
    startTransition(() => {
      if (pathname.startsWith("/curriculum")) {
        router.push(`/curriculum/${code}`);
      } else if (
        pathname.startsWith("/hangul") ||
        pathname.startsWith("/kana") ||
        pathname.startsWith("/pinyin") ||
        pathname.startsWith("/alfabet")
      ) {
        router.push(getLanguageConfig(code).scriptRoute);
      } else {
        router.refresh();
      }
    });

    if (!isGuest) {
      fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeLangCode: code }),
      })
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ["me"] });
          queryClient.invalidateQueries({ queryKey: ["curriculum"] });
        })
        .catch(() => {});
    } else {
      queryClient.invalidateQueries({ queryKey: ["curriculum"] });
    }
  };

  const navItems = [
    { href: "/curriculum", label: "Kurikulum", icon: BookOpen },
    {
      href: activeLang.scriptRoute,
      label: activeLang.scriptTitle,
      icon: PenNib,
    },
    { href: "/grammar", label: "Tata Bahasa", icon: TextAa },
    { href: "/dictionary", label: "Kamus", icon: BookOpenText },
    { href: "/flashcards", label: "Flashcard", icon: Cards },
    {
      href: "/review",
      label: "Ulasan SRS",
      icon: Cards,
      badge: dueSrsCount > 0 ? dueSrsCount : undefined,
      badgeColor: "bg-amber-500 text-white",
    },
    {
      href: "/mistakes",
      label: "Klinik Kesalahan",
      icon: FirstAidKit,
      badge: mistakesCount > 0 ? mistakesCount : undefined,
      badgeColor: "bg-rose-600 text-white",
    },
    { href: "/exam", label: "Simulasi Ujian", icon: Exam },
    { href: "/analytics", label: "Analitik", icon: ChartBar },
    { href: "/quests", label: "Misi & Peti", icon: Target },
    { href: "/leaderboard", label: "Peringkat", icon: Trophy },
    { href: "/courses", label: "Semua Bahasa", icon: Globe },
    { href: "/settings", label: "Pengaturan", icon: GearSix },
  ];

  const mobileTabs = [
    { href: "/curriculum", label: "Kurikulum", icon: BookOpen },
    {
      href: activeLang.scriptRoute,
      label: activeLang.code === "ko" ? "Hangul" : "Aksara",
      icon: PenNib,
    },
    {
      href: "/review",
      label: "Ulasan",
      icon: Cards,
      badge: dueSrsCount > 0 ? dueSrsCount : undefined,
    },
    { href: "/exam", label: "Ujian", icon: Exam },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const userInitial = (data?.user?.name ?? "Tamu").slice(0, 1).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 dark:bg-slate-950 lg:pb-0">
      {/* Desktop Sidebar Kiri Tetap (248px) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r-2 border-slate-200/90 bg-white px-3.5 py-4 dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <Link
          href="/"
          prefetch={true}
          onClick={() => audioService.playPop()}
          className="mb-5 flex items-center px-2"
        >
          <FarrelTalkLogo size="md" />
        </Link>

        {/* Menu Navigasi */}
        <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => audioService.playPop()}
                className={cn(
                  "flex min-h-[44px] items-center justify-between rounded-2xl border-2 px-3.5 py-2 text-sm font-extrabold transition",
                  active
                    ? "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                    : "border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon size={20} weight={active ? "fill" : "bold"} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[11px] font-bold",
                      item.badgeColor ?? "bg-blue-600 text-white"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Sidebar: 100% Gratis Info / Simpan Progres Tamu */}
        <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
          {isGuest ? (
            <div className="rounded-2xl border-2 border-blue-200/90 bg-blue-50/80 p-3 dark:border-blue-800 dark:bg-blue-950/40">
              <p className="text-xs font-bold text-blue-900 dark:text-blue-200">
                Mode Tamu Aktif ({xpTotal} XP · {gemsCount} Gems)
              </p>
              <p className="mt-0.5 text-[11px] text-blue-700/80 dark:text-blue-300">
                Buat akun gratis agar progres & SRS tidak hilang.
              </p>
              <Link href="/register" className="mt-2.5 block">
                <Button3D variant="blue" size="xs" fullWidth>
                  <UserPlus size={14} weight="bold" /> Simpan Progres Gratis
                </Button3D>
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-200/90 bg-emerald-50/70 px-3 py-2 text-[11px] font-extrabold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
              ✨ 100% Gratis Selamanya · Semua Level Terbuka
            </div>
          )}
        </div>
      </aside>

      {/* AppTopBar Tetap (Selalu tampil di /curriculum dan seluruh halaman app) */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b-2 border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 lg:pl-[248px]"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
          {/* KIRI: Logo FarrelTalk (Mobile/Tablet) + Course Switcher Dropdown */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              prefetch={true}
              onClick={() => audioService.playPop()}
              aria-label="Kembali ke Dashboard FarrelTalk"
              className="flex shrink-0 items-center lg:hidden"
            >
              <FarrelTalkLogo size="sm" showWordmark={false} />
            </Link>

            <div className="relative">
            <button
              type="button"
              onClick={() => {
                audioService.playPop();
                setLangMenuOpen((v) => !v);
                setXpPopoverOpen(false);
                setProfileOpen(false);
              }}
              className={cn(
                "flex min-h-[40px] items-center gap-2 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition",
                activeLang.softBadgeClass
              )}
            >
              <FlagSvg code={activeLang.code} />
              <span className="hidden sm:inline">{activeLang.name}</span>
              <span className="uppercase sm:hidden">{activeLang.code}</span>
              <CaretDown size={14} weight="bold" />
            </button>

            {langMenuOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border-2 border-slate-200/90 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Pilih Jalur Bahasa (100% Gratis)
                </div>
                <div className="space-y-1">
                  {LANGUAGE_LIST.map((lang) => {
                    const selected = lang.code === activeLang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleSelectLanguage(lang.code)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-bold transition",
                          selected
                            ? lang.softBadgeClass
                            : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <FlagSvg code={lang.code} />
                          <span>
                            <span className="block font-extrabold">
                              {lang.name}
                            </span>
                            <span className="text-[10px] opacity-75">
                              {lang.certName}
                            </span>
                          </span>
                        </span>
                        {selected && <Check size={16} weight="bold" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            </div>
          </div>

          {/* KANAN: Kamus Ctrl+K, Streak Api, Total XP (+ Popover Level), Gems, Menu Misi & Peti, Mute Audio, Avatar */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* 0. Tombol Quick Dictionary Ctrl+K (Nonaktif di rute /exam/*) */}
            {!pathname.startsWith("/exam") && (
              <button
                type="button"
                onClick={() => {
                  audioService.playPop();
                  setDictOpen(true);
                }}
                aria-label="Buka Kamus Mini (Ctrl+K)"
                title="Kamus Mini & Simpan SRS (Ctrl+K)"
                className="flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-white px-2.5 py-1 text-xs font-extrabold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <MagnifyingGlass size={16} weight="bold" className="text-[#2563EB]" />
                <span className="hidden md:inline">Kamus</span>
                <kbd className="hidden rounded border border-slate-200 bg-slate-100 px-1 font-mono text-[10px] font-bold text-slate-500 lg:inline dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300">
                  Ctrl+K
                </kbd>
              </button>
            )}

            {/* 1. Streak Api */}
            <Link
              href="/quests"
              prefetch={true}
              onClick={() => audioService.playStreakFlame()}
              title="Streak Belajar Harian"
              className="flex min-h-[38px] items-center gap-1 rounded-xl border-2 border-amber-200/90 bg-amber-50 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
            >
              <Fire size={17} weight="fill" className="text-[#D97706]" />
              <span className="tabular-nums">{streakCount}</span>
            </Link>

            {/* 2. Total XP + Popover Bar Progres Naik Level */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  audioService.playPop();
                  setXpPopoverOpen((v) => !v);
                  setLangMenuOpen(false);
                  setProfileOpen(false);
                }}
                className="flex min-h-[38px] items-center gap-1 rounded-xl border-2 border-blue-200/90 bg-blue-50 px-2.5 py-1 font-mono text-xs font-extrabold text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
              >
                <Lightning size={16} weight="fill" className="text-[#3B82F6]" />
                <span className="tabular-nums">{xpTotal}</span>
                <span className="hidden sm:inline">XP</span>
              </button>

              {xpPopoverOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-900 dark:text-white">
                      Level {xpLevel.levelNumber}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-blue-600">
                      {xpLevel.xpInLevel} / {xpLevel.xpForNextLevel} XP
                    </span>
                  </div>
                  <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#3B82F6] transition-all"
                      style={{ width: `${xpLevel.percent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Kurang{" "}
                    <strong className="font-mono text-slate-800 dark:text-slate-200">
                      {xpLevel.xpRemaining} XP
                    </strong>{" "}
                    lagi untuk naik ke Level {xpLevel.levelNumber + 1}!
                  </p>
                </div>
              )}
            </div>

            {/* 3. Gems */}
            <Link
              href="/quests"
              prefetch={true}
              onClick={() => audioService.playCoinJingle()}
              title="Gems Kamu"
              className="flex min-h-[38px] items-center gap-1 rounded-xl border-2 border-sky-200/90 bg-sky-50 px-2.5 py-1 font-mono text-xs font-extrabold text-sky-700 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
            >
              <Diamond size={16} weight="fill" className="text-[#0284C7]" />
              <span className="tabular-nums">{gemsCount}</span>
            </Link>

            {/* 4. Tombol Buka Menu Misi & Peti Hadiah */}
            <Link
              href="/quests"
              prefetch={true}
              onClick={() => audioService.playPop()}
              title="Buka Menu Misi & Peti Hadiah"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-xl border-2 border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-800 transition hover:bg-amber-100 sm:flex dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <Gift size={17} weight="fill" className="text-[#D97706]" />
              <span className="hidden md:inline">Peti Misi</span>
            </Link>

            {/* 5. Toggle Mute Audio (all | muted) */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Nyalakan efek suara" : "Bisukan efek suara"}
              title={isMuted ? "Suara: Muted" : "Suara: Aktif"}
              className={cn(
                "flex h-[38px] w-[38px] items-center justify-center rounded-xl border-2 transition",
                isMuted
                  ? "border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              )}
            >
              {isMuted ? (
                <SpeakerSlash size={18} weight="bold" />
              ) : (
                <SpeakerHigh size={18} weight="fill" />
              )}
            </button>

            {/* 6. Avatar Profil / Tombol Daftar Tamu */}
            {isGuest ? (
              <Link href="/register">
                <Button3D variant="blue" size="xs">
                  Daftar
                </Button3D>
              </Link>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    audioService.playPop();
                    setProfileOpen((v) => !v);
                    setLangMenuOpen(false);
                    setXpPopoverOpen(false);
                  }}
                  aria-label="Profil pengguna"
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-[#0F172A] text-xs font-black text-white shadow-[0_2px_0_0_#020617]"
                >
                  {userInitial}
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border-2 border-slate-200/90 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                    <div className="border-b border-slate-100 pb-2.5 dark:border-slate-800">
                      <div className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                        {data?.user?.name ?? "Pembelajar"}
                      </div>
                      <div className="truncate text-[11px] text-slate-500">
                        {data?.user?.email}
                      </div>
                    </div>
                    <div className="mt-2 space-y-1">
                      <Link
                        href="/settings"
                        prefetch={true}
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-xl px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Pengaturan Belajar
                      </Link>
                      <Link
                        href="/onboarding"
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-xl px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Atur Target Harian
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          setProfileOpen(false);
                          await signOut({ redirect: false });
                          router.push("/");
                          router.refresh();
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      >
                        <SignOut size={16} weight="bold" />
                        <span>Keluar</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:pl-[248px]">
        <div className="mx-auto max-w-5xl px-4 py-6">{children}</div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-slate-200/90 bg-white/95 px-2 py-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
        <div className="grid grid-cols-5 gap-1">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                prefetch={true}
                onClick={() => audioService.playPop()}
                className={cn(
                  "relative flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-extrabold transition",
                  active
                    ? "text-[#3B82F6]"
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                <Icon size={22} weight={active ? "fill" : "bold"} />
                <span className="mt-0.5">{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className="absolute right-2 top-1 rounded-full bg-amber-500 px-1.5 font-mono text-[10px] font-bold text-white">
                    {tab.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex min-h-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-extrabold text-slate-500 dark:text-slate-400"
              >
                <DotsThreeCircle size={22} weight="bold" />
                <span className="mt-0.5">Lainnya</span>
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" title="Menu Lengkap FarrelTalk">
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { href: "/grammar", label: "Tata Bahasa", icon: TextAa },
                  { href: "/dictionary", label: "Kamus Mini", icon: BookOpenText },
                  { href: "/analytics", label: "Analitik Ujian", icon: ChartBar },
                  {
                    href: "/mistakes",
                    label: `Klinik Salah (${mistakesCount})`,
                    icon: FirstAidKit,
                  },
                  { href: "/flashcards", label: "Flashcard", icon: Cards },
                  { href: "/quests", label: "Misi & Peti", icon: Gift },
                  { href: "/leaderboard", label: "Peringkat", icon: Trophy },
                  { href: "/courses", label: "Semua Bahasa", icon: Globe },
                  { href: "/settings", label: "Pengaturan", icon: GearSix },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={true}
                      onClick={() => setMoreOpen(false)}
                      className="flex min-h-[52px] items-center gap-3 rounded-2xl border-2 border-slate-200/90 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <Icon size={20} weight="bold" className="text-[#3B82F6]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                {isGuest ? (
                  <Link
                    href="/register"
                    onClick={() => setMoreOpen(false)}
                    className="col-span-2"
                  >
                    <Button3D variant="blue" fullWidth>
                      Daftar Gratis & Simpan XP
                    </Button3D>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      setMoreOpen(false);
                      await signOut({ redirect: false });
                      router.push("/");
                    }}
                    className="col-span-2 flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-rose-200 bg-rose-50 text-sm font-bold text-rose-700"
                  >
                    <SignOut size={18} weight="bold" />
                    <span>Keluar Akun</span>
                  </button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      {/* Modal Kamus Mini Global Ctrl+K (Otomatis nonaktif di /exam/*) */}
      <QuickDictionaryModal
        open={dictOpen}
        onOpenChange={setDictOpen}
        activeLangCode={activeLang.code}
      />
    </div>
  );
}

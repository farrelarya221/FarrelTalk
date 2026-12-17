"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Play, SignIn, Sparkle } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { MascotBubble } from "@/components/mascot/MascotBubble";

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12 dark:bg-slate-950">
      <div className="w-full max-w-lg space-y-6 rounded-3xl border-2 border-slate-200/90 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <Link href="/" prefetch={true}>
            <FarrelTalkLogo size="md" />
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 border border-emerald-200">
            <Sparkle size={13} weight="fill" /> 100% Gratis
          </span>
        </div>

        <MascotBubble
          mood="happy"
          message="Selamat datang di FarrelTalk! Kamu bisa langsung mencoba pelajaran pertama tanpa perlu login."
          subMessage="Seluruh 6 bahasa dari level dasar hingga ujian sertifikasi terbuka 100% gratis selamanya."
        />

        <div className="space-y-3">
          <Link href="/onboarding" className="block">
            <Button3D variant="blue" fullWidth size="lg">
              Atur Jalur Belajar (4 Langkah Cepat) <ArrowRight size={18} weight="bold" />
            </Button3D>
          </Link>

          <Link href="/learn/ko-topik1-u1-salam-perkenalan" className="block">
            <Button3D variant="emerald" fullWidth size="md">
              <Play size={17} weight="fill" /> Langsung Coba Pelajaran Korea Pertama
            </Button3D>
          </Link>

          <Link href="/login" className="block">
            <Button3D variant="white" fullWidth size="md">
              <SignIn size={18} weight="bold" /> Sudah Punya Akun? Masuk
            </Button3D>
          </Link>
        </div>
      </div>
    </div>
  );
}

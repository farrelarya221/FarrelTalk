"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Diamond, Lightning, UserPlus } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { Input } from "@/components/ui/Input";
import { MascotBubble } from "@/components/mascot/MascotBubble";
import { useGuestState } from "@/lib/guest-store";

export default function RegisterPage() {
  const router = useRouter();
  const guest = useGuestState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          activeLangCode: guest.activeLangCode,
          guestXp: guest.xpTotal,
          guestGems: guest.gems,
          dailyGoalMins: guest.dailyGoalMins,
          learningGoal: guest.learningGoal,
          initialLevel: guest.initialLevel,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message ?? "Pendaftaran gagal.");
        setLoading(false);
        return;
      }

      const loginRes = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (loginRes?.error) {
        router.push("/login");
      } else {
        router.push(`/curriculum/${guest.activeLangCode}`);
        router.refresh();
      }
    } catch {
      setError("Terjadi kesalahan jaringan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 dark:bg-slate-950">
      <div className="mx-auto mb-6 flex max-w-md items-center justify-between">
        <Link href="/" prefetch={true}>
          <FarrelTalkLogo size="md" />
        </Link>
        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-700">
          100% Gratis Selamanya
        </span>
      </div>

      <div className="mx-auto max-w-md space-y-5">
        <MascotBubble
          mood="happy"
          message="Simpan progres belajarmu! Semua 6 bahasa dan simulasi ujian sertifikasi 100% gratis tanpa biaya langganan."
          compact
        />

        {(guest.xpTotal > 0 || guest.claimedLandingChest) && (
          <div className="flex items-center justify-between rounded-2xl border-2 border-amber-200/90 bg-amber-50 px-4 py-3 text-xs font-extrabold text-amber-900">
            <span>Hadiah Sesi Tamu Siap Disimpan:</span>
            <span className="flex items-center gap-3 font-mono">
              <span className="flex items-center gap-1 text-blue-700">
                <Lightning size={15} weight="fill" /> {guest.xpTotal} XP
              </span>
              <span className="flex items-center gap-1 text-sky-700">
                <Diamond size={15} weight="fill" /> {guest.gems} Gems
              </span>
            </span>
          </div>
        )}

        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Buat Akun Gratis
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Sinkronkan Streak, dek SRS harian, Klinik Kesalahan, dan riwayat skor ujian CBT.
          </p>

          <form onSubmit={handleRegister} className="mt-5 space-y-4">
            <Input
              label="Nama Lengkap"
              type="text"
              placeholder="Contoh: Farrel Pratama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Kata Sandi"
              type="password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}

            <Button3D variant="blue" type="submit" fullWidth size="lg" disabled={loading}>
              <UserPlus size={20} weight="bold" />
              {loading ? "Menyimpan Akun..." : "Daftar & Simpan Progres"}
            </Button3D>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-extrabold text-blue-600 hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

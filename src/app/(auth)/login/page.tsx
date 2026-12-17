"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Play, SignIn, Sparkle } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { FarrelTalkLogo } from "@/components/brand/FarrelTalkLogo";
import { Input } from "@/components/ui/Input";
import { MascotBubble } from "@/components/mascot/MascotBubble";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (res?.error) {
        setError("Email atau kata sandi salah. Silakan periksa kembali.");
      } else {
        router.push("/curriculum");
        router.refresh();
      }
    } catch {
      setError("Gagal masuk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setLoading(true);
    setEmail("demo@merantalk.id");
    setPassword("password123");
    try {
      const res = await signIn("credentials", {
        email: "demo@merantalk.id",
        password: "password123",
        redirect: false,
      });
      if (res?.error) {
        setError("Akun demo belum tersedia. Pastikan database sudah di-seed.");
      } else {
        router.push("/curriculum");
        router.refresh();
      }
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
        <Link href="/learn/ko-topik1-u1-salam-perkenalan">
          <Button3D variant="white" size="xs">
            <Play size={13} weight="fill" /> Coba Tanpa Login
          </Button3D>
        </Link>
      </div>

      <div className="mx-auto max-w-md space-y-5">
        <MascotBubble
          mood="idle"
          message="Selamat datang kembali! Semua materi 6 bahasa & simulasi ujian terbuka 100% gratis."
          compact
        />

        <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Masuk ke Akun
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Lanjutkan progres belajar, ulasan SRS, dan simulasi CBT kamu.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              label="Kata Sandi"
              type="password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}

            <Button3D variant="blue" type="submit" fullWidth size="lg" disabled={loading}>
              <SignIn size={20} weight="bold" />
              {loading ? "Memproses..." : "Masuk Sekarang"}
            </Button3D>
          </form>

          {/* Akses Cepat Akun Demo */}
          <div className="mt-5 rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/70 p-3.5 dark:border-sky-800 dark:bg-sky-950/30">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-sky-800 dark:text-sky-300">
              <Sparkle size={15} weight="fill" />
              <span>Ingin langsung lihat akun terisi?</span>
            </div>
            <Button3D
              variant="white"
              size="sm"
              fullWidth
              disabled={loading}
              onClick={handleDemoLogin}
            >
              Masuk Instan Akun Demo (Farrel)
            </Button3D>
          </div>

          <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-extrabold text-blue-600 hover:underline"
            >
              Daftar Gratis
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { BellRinging, BellSlash } from "@phosphor-icons/react";
import { Button3D } from "@/components/ui/Button3D";
import { audioService } from "@/lib/audio-service";

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function StudyReminderToggle({ compact = false }: { compact?: boolean }) {
  const { status } = useSession();
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/push/subscribe")
      .then((r) => r.json())
      .then((json) => {
        if (json?.success && json.data) {
          setEnabled(Boolean(json.data.isEnabled));
        }
      })
      .catch(() => {});
  }, [status]);

  const handleToggle = async () => {
    audioService.playPop();
    setFeedback(null);

    if (status !== "authenticated") {
      setFeedback("Masuk akun gratis untuk mengaktifkan pengingat belajar harian.");
      return;
    }

    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      !("serviceWorker" in navigator) ||
      !("PushManager" in window)
    ) {
      setFeedback("Browser perangkat ini belum mendukung Web Push Notification.");
      return;
    }

    setLoading(true);
    try {
      if (enabled) {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        const endpoint = sub?.endpoint;
        if (sub) await sub.unsubscribe().catch(() => {});
        await fetch("/api/push/subscribe", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint }),
        });
        setEnabled(false);
        setFeedback("Pengingat belajar harian dinonaktifkan.");
        return;
      }

      if (!vapidPublicKey) {
        setFeedback(
          "Kunci VAPID belum diisi di .env (NEXT_PUBLIC_VAPID_PUBLIC_KEY). Jalankan npx web-push generate-vapid-keys."
        );
        return;
      }

      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setFeedback("Izin notifikasi ditolak oleh browser.");
        return;
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      });

      const subJson = subscription.toJSON();
      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          endpoint: subJson.endpoint,
          keys: {
            p256dh: subJson.keys?.p256dh ?? "",
            auth: subJson.keys?.auth ?? "",
          },
          reminderHourWib: 19,
        }),
      });

      if (res.ok) {
        audioService.playSuccess();
        setEnabled(true);
        setFeedback("Pengingat aktif! Notifikasi belajar akan dikirim pukul 19:00 WIB.");
      } else {
        setFeedback("Gagal menyimpan langganan pengingat.");
      }
    } catch {
      setFeedback("Gagal mengaktifkan notifikasi di perangkat ini.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={
        compact
          ? "rounded-2xl border-2 border-slate-200/90 bg-white p-4 shadow-[0_4px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
          : "rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_5px_0_0_#E2E8F0] dark:border-slate-800 dark:bg-slate-900"
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              enabled
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                : "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
            }`}
          >
            {enabled ? (
              <BellRinging size={20} weight="fill" />
            ) : (
              <BellSlash size={20} weight="bold" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              Pengingat Belajar Harian (19:00 WIB)
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              100% gratis via Web Push untuk menjaga streak &amp; antrean SRS.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3">
        {status === "unauthenticated" ? (
          <Link href="/register" prefetch={true} className="block">
            <Button3D variant="white" size="xs" fullWidth>
              Daftar Gratis untuk Aktifkan Pengingat
            </Button3D>
          </Link>
        ) : (
          <Button3D
            variant={enabled ? "emerald" : "blue"}
            size="xs"
            fullWidth
            disabled={loading}
            onClick={handleToggle}
          >
            {loading
              ? "Memproses..."
              : enabled
              ? "Pengingat Aktif (Ketuk untuk Matikan)"
              : "Aktifkan Pengingat 19:00 WIB"}
          </Button3D>
        )}
      </div>

      {feedback && (
        <p className="mt-2 text-[11px] font-bold text-sky-700 dark:text-sky-300">
          {feedback}
        </p>
      )}

      <p className="mt-2 text-[10px] leading-relaxed text-slate-400 dark:text-slate-500">
        Catatan pengguna iPhone (iOS): notifikasi Web Push aktif setelah FarrelTalk dipasang ke Layar Utama lewat Safari.
      </p>
    </div>
  );
}

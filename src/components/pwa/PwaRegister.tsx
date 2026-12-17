"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }
    const shouldRegister =
      process.env.NODE_ENV === "production" ||
      window.localStorage.getItem("farreltalk_sw_dev") === "1";

    if (!shouldRegister) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Abaikan diam-diam jika browser membatasi SW
    });
  }, []);

  return null;
}

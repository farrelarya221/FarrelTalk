import https from "node:https";
import type { NextConfig } from "next";

// Batasi koneksi TLS paralel saat mengunduh slice CJK Google Fonts (KR/JP/SC) agar tidak terkena ECONNRESET
https.globalAgent.maxSockets = 6;

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: [
      "@phosphor-icons/react",
      "framer-motion",
      "lucide-react",
    ],
  },
};

export default nextConfig;

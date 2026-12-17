# Playbook Prompt Antigravity
## Urutan Prompt Siap Tempel untuk Membangun Merantalk Clone + Modul Bahasa Korea

Ekstrak file `merantalk-korea-starter-pack.zip` ke folder proyek barumu terlebih dahulu, lalu jalankan prompt berikut satu per satu di **Antigravity**. Tunggu setiap fase selesai dan terverifikasi sebelum lanjut ke fase berikutnya.

---

## Fase 1: Setup Proyek Next.js, Database Prisma, dan Seed Korea

```text
Baca file CLAUDE.md, docs/PRD.md, dan docs/ARCHITECTURE.md di root proyek ini.
Lakukan setup awal proyek Next.js (App Router, TypeScript strict, Tailwind CSS v4) di folder ini dengan dependensi:
@prisma/client, prisma, @tanstack/react-query, zod, framer-motion, @phosphor-icons/react, @radix-ui/react-tabs, @radix-ui/react-dialog, next-auth@beta, bcryptjs, dan midtrans-client.

Aturan fase ini:
1. Gunakan prisma/schema.prisma dan prisma/seed-korea.ts yang sudah tersedia di folder prisma/.
2. Siapkan .env.example berisi DATABASE_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, MIDTRANS_SERVER_KEY, NEXT_PUBLIC_MIDTRANS_CLIENT_KEY.
3. Konfigurasi font Plus Jakarta Sans, JetBrains Mono, Noto Sans KR, Noto Sans JP, dan Noto Sans SC di src/app/layout.tsx beserta Providers (TanStack Query + Framer MotionConfig reducedMotion="user").
4. Buat src/lib/prisma.ts, src/lib/haptics.ts, dan src/modules/languages/registry.ts untuk 6 bahasa (ja, en, de, fr, zh, ko).
5. Verifikasi dengan npx prisma generate dan npm run typecheck.
```

---

## Fase 2: Design System Taktil, Navigasi, Auth, dan Onboarding

```text
Baca docs/UI_UX_SPEC.md bagian Design Tokens, Sistem Komponen Inti, dan Navigasi.
Bangun fondasi UI dan alur masuk pengguna:
1. Buat komponen UI reusable di src/components/ui/: Button3D (dengan efek tekan border-b-4 dan trigger haptics), Skeleton, Input, Tabs, dan Sheet.
2. Buat komponen maskot di src/components/mascot/MascotBubble.tsx dengan 4 state ekspresi (idle, happy, thinking, encouraging).
3. Bangun halaman Landing (/), Login (/login), Register (/register), dan Onboarding (/onboarding) untuk memilih bahasa pertama (default sorot Bahasa Korea), tujuan belajar, dan target menit harian.
4. Bangun layout aplikasi terautentikasi di src/app/(app)/layout.tsx berisi Sidebar desktop dan Bottom Navigation mobile yang otomatis menyesuaikan menu Aksara (/hangul untuk Korea, /kana untuk Jepang, /pinyin untuk Mandarin, /alfabet/:lang untuk EN/DE/FR).
5. Pastikan tampilan mobile-first, kontras WCAG AA, dan dukung dark/light mode.
```

---

## Fase 3: Integrasi Hangul Studio dan Halaman Kurikulum

```text
Integrasikan komponen src/modules/languages/ko/HangulStudio.tsx yang sudah ada ke rute src/app/(app)/hangul/page.tsx.
Lengkapi juga:
1. API GET /api/scripts/hangul dan POST /api/scripts/progress untuk memuat 40 Jamo dari database dan menyimpan progres latihan tracing pengguna ke UserScriptProgress.
2. Halaman Kurikulum di src/app/(app)/curriculum/page.tsx dan API GET /api/curriculum?lang=ko yang menampilkan Course Switcher, peta Unit & Lesson bertahap, indikator gembok Pro (TOPIK 4-6 dan EPS-TOPIK CBT), serta widget Target Harian dan Antrean SRS.
3. Halaman Tata Bahasa (/grammar dan /grammar/[id]) lengkap dengan tabel perbandingan Honorifics Korea (Banmal, Haeyoche, Hasipsioche) dan kuis cek pemahaman instan.
```

---

## Fase 4: Core Learning Workspace, SRS Review, dan Mistake Clinic

```text
Baca docs/PRD.md (bagian 4.2, 4.5, 4.6) dan docs/ARCHITECTURE.md (bagian 5 dan 6).
Bangun mesin latihan utama dan retensi memori:
1. Halaman /learn/[lessonId] dan /learn/[lessonId]/complete beserta API GET /api/curriculum/lessons/[id], POST /api/exercises/submit, dan POST /api/curriculum/lessons/[id]/complete.
2. Dukung seluruh tipe soal: MULTIPLE_CHOICE, LISTENING_CHOICE (dengan komponen VoiceVisualizer + kecepatan 1.0x dan 0.75x), WORD_ORDER, FILL_BLANK, dan TYPING (wajib tangani e.nativeEvent.isComposing agar input Hangul tidak terpotong saat tekan Enter).
3. Setiap jawaban salah otomatis masuk ke UserMistake. Bangun halaman /mistakes beserta API GET /api/exercises/mistakes dan POST /api/exercises/mistakes/submit (selesai setelah 2x benar berturut-turut).
4. Bangun halaman /flashcards dan /review (SRS SM-2) beserta API GET /api/srs/due dan POST /api/srs/review dengan 4 tombol penilaian (Again, Hard, Good, Easy) dan toggle sembunyikan Romanisasi untuk kartu Korea.
```

---

## Fase 5: Simulasi Ujian CBT (TOPIK I-II & EPS-TOPIK)

```text
Baca spesifikasi Readiness Exam di docs/PRD.md (bagian 4.7) dan docs/UI_UX_SPEC.md (bagian 4.5).
Bangun modul simulasi ujian lengkap:
1. API POST /api/exams/start, POST /api/exams/submit, GET /api/exams/result/[id], dan GET /api/exams/history/[levelId] dengan validasi batas waktu di server dan Entitlement Guard Pro (HTTP 403 PRO_REQUIRED jika level isProOnly dan user belum Pro).
2. Halaman /exam/[langCode]/[levelCode] dengan 3 tahap: Layar Pra-Ujian, Layar Ujian Aktif (Countdown Timer JetBrains Mono, peta navigasi grid nomor soal ala CBT, batas putar audio 2x pada soal Listening), dan Layar Hasil Ujian (status LULUS/BELUM LULUS, rincian skor per skill, dan filter pembahasan jawaban salah).
```

---

## Fase 6: Gamifikasi, Pricing Midtrans Snap, dan QA Akhir

```text
Selesaikan fitur retensi, monetisasi, dan pengecekan kualitas akhir:
1. Bangun halaman /quests (Misi Harian + klaim peti XP) dan /leaderboard (Papan Peringkat mingguan berbasis XpLog) serta sistem Streak harian.
2. Bangun halaman /pricing dengan toggle Bulanan/Tahunan dan integrasi Midtrans Snap di POST /api/billing/midtrans/checkout serta webhook verifikasi SHA-512 di POST /api/billing/midtrans/webhook untuk mengaktifkan User.tier = PRO secara otomatis.
3. Buat modal TierUpgradeBanner saat pengguna Gratis mengeklik level Pro (TOPIK 4 atau EPS-TOPIK CBT).
4. Jalankan npm run typecheck dan npm run build, perbaiki semua error hingga build produksi bersih 100%.
```

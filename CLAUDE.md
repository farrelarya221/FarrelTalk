# CLAUDE.md - Panduan Eksekusi Proyek Merantalk Clone + Modul Bahasa Korea

Dokumen ini adalah aturan kerja wajib untuk agen coding (Antigravity / Claude Code) saat membangun proyek ini. Baca seluruh aturan ini bersama `docs/PRD.md`, `docs/ARCHITECTURE.md`, dan `docs/UI_UX_SPEC.md` sebelum menulis kode.

## 1. Stack dan Konvensi Utama

- **Framework:** Next.js 15+ (App Router), React 19, TypeScript (`strict: true`).
- **Styling:** Tailwind CSS v4, Radix UI (`@radix-ui/react-tabs`, `@radix-ui/react-dialog`), Phosphor Icons (`@phosphor-icons/react`), Framer Motion (`framer-motion`).
- **Data & Validasi:** TanStack Query v5 (`@tanstack/react-query`), Zod (`zod`), Prisma ORM (`@prisma/client`) dengan PostgreSQL.
- **Autentikasi:** Auth.js v5 (`next-auth`) dengan provider Credentials dan Google.
- **Pembayaran:** Midtrans Snap + Webhook SHA-512 verification.
- **Bahasa UI:** Seluruh teks antarmuka, pesan error, penjelasan soal, dan instruksi ditulis dalam **Bahasa Indonesia yang natural**.

## 2. Aturan Arsitektur Wajib

1. **Language-Agnostic Core Engine:** Jangan pernah menaruh logika *hardcode* bahasa tertentu di `src/modules/core-learning/`. Semua perilaku khusus bahasa (Jepang, Inggris, Jerman, Prancis, Mandarin, Korea) wajib didaftarkan lewat `src/modules/languages/registry.ts`.
2. **Validasi Backend Ketat:** Setiap Route Handler di `src/app/api/**` wajib memvalidasi body/query memakai Zod dan mengecek sesi pengguna. Skor ujian, XP, dan status kelulusan dihitung penuh di server, bukan dari payload klien.
3. **Paywall Entitlement Guard:** Sebelum mengembalikan soal dari `GET /api/curriculum/lessons/:id` atau memulai ujian di `POST /api/exams/start`, server wajib mengecek `level.isProOnly`. Jika `true` dan pengguna bukan Pro aktif (`proExpiresAt < NOW()`), kembalikan HTTP `403` dengan `{ code: "PRO_REQUIRED" }`.
4. **Proteksi IME Keyboard (Wajib untuk Korea, Jepang, Mandarin):** Setiap input teks latihan ketik wajib memeriksa `event.nativeEvent.isComposing || event.keyCode === 229` sebelum mengeksekusi submit pada tombol `Enter`.
5. **Tipografi Multi-Aksara:** Muat font `Plus Jakarta Sans`, `JetBrains Mono`, `Noto Sans KR`, `Noto Sans JP`, dan `Noto Sans SC` lewat `next/font/google` di `src/app/layout.tsx`.

## 3. Aturan Bisnis Penting

- **SRS (SM-2 Modifikasi):** Rating `again` mengulang kartu di sesi yang sama (`intervalDays = 0`), `hard` mengalikan interval dengan `1.2`, `good` mengikuti progresi `1 -> 6 -> round(interval * easeFactor)`, dan `easy` memberi bonus `1.3x` serta menaikkan `easeFactor` sebesar `0.15`.
- **Mistake Clinic:** Jawaban salah di sesi `/learn/:id` otomatis dicatat ke tabel `UserMistake`. Soal baru dianggap selesai (`resolvedAt = NOW()`) setelah dijawab benar **2 kali berturut-turut** di `/mistakes`.
- **Ujian CBT Korea:**
  - `TOPIK_1` dan `TOPIK_2`: Listening + Reading (tanpa Writing).
  - `TOPIK_3` hingga `TOPIK_6`: Listening + Writing + Reading.
  - `EPS_TOPIK_CBT`: 40 soal (20 Reading + 20 Listening), timer 50 menit, batas putar audio maksimal 2 kali per soal Listening.
- **Midtrans Webhook:** Wajib verifikasi `SHA512(order_id + status_code + gross_amount + MIDTRANS_SERVER_KEY)`. Gunakan `orderId` sebagai kunci idempotency agar transaksi tidak diproses dua kali.

## 4. Standar UI/UX

- Gunakan komponen `Button3D` (`border-b-4` dengan efek tekan `active:translate-y-[3px]`) untuk semua CTA utama dan tombol pilihan jawaban.
- Bungkus root app dengan `<MotionConfig reducedMotion="user">`.
- Di halaman `/learn/:id` dan `/exam/...`, sembunyikan sidebar/bottom navigation agar fokus penuh pada soal.
- Pastikan seluruh area klik di mobile minimal `44x44px` dan kanvas tracing Hangul/Kana mendukung `PointerEvent` (`touch-action: none`).

## 5. Checklist Verifikasi Sebelum Selesai

- [ ] `npx prisma validate` dan `npx prisma migrate dev` berjalan tanpa error.
- [ ] `npx tsx prisma/seed-korea.ts` berhasil mengisi 40 Jamo, level TOPIK/EPS-TOPIK, unit TOPIK 1, grammar, flashcard, dan soal CBT.
- [ ] `npm run typecheck` dan `npm run build` lulus tanpa error TypeScript.
- [ ] Alur penuh teruji: pilih Bahasa Korea -> Hangul Studio -> Learn Lesson -> Mistake Clinic -> SRS Review -> Simulasi EPS-TOPIK -> Paywall Pro.

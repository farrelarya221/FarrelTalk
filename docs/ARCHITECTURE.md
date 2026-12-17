# System Architecture Specification
## Platform Pembelajaran Bahasa Asing Multi-Track (Next.js + TypeScript + Modul Korea)

**Versi:** 1.0  
**Tanggal:** 16 Desember 2026

---

## 1. Gambaran Umum Arsitektur

Aplikasi ini dirancang sebagai **Modular Monolith** di atas **Next.js App Router (TypeScript)** agar pengembangan cepat, aman secara tipe data (*end-to-end type safety*), ramah SEO di halaman publik, dan tetap rapi untuk mengelola banyak jalur bahasa sekaligus.

Prinsip utamanya adalah **Language-Agnostic Core Engine**: mesin belajar (`/learn`), SRS (`/review`), klinik kesalahan (`/mistakes`), simulasi ujian (`/exam`), gamifikasi, dan pembayaran tidak boleh mengandung logika *hardcode* bahasa tertentu. Fitur khas tiap bahasa (seperti `KanaTracingPad`, `PinyinStudio`, dan `HangulStudio`) ditempatkan sebagai plugin modul bahasa yang mendaftarkan diri ke *Language Registry*.

## 2. Tech Stack

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| Framework Full-Stack | Next.js 15+ (App Router) & React 19 | SSR/SSG untuk SEO halaman kurikulum dan pricing, Route Handlers untuk API terpadu |
| Bahasa Pemrograman | TypeScript (strict mode) | Mencegah bug skema soal, payload SRS, dan kalkulasi skor ujian |
| Styling & Komponen | Tailwind CSS v4, Radix UI, Phosphor Icons | Sesuai pola desain modern dan aksesibel milik Merantalk |
| Animasi & Interaksi | Framer Motion + Web Vibration API | Animasi transisi soal, efek maskot, dan umpan balik haptik tombol 3D |
| Data Fetching & Validasi | TanStack Query v5 + Zod | Caching progres belajar, optimistic UI, dan validasi ketat API |
| Database & ORM | PostgreSQL + Prisma ORM | Relasi kuat untuk kurikulum bertingkat, SRS, riwayat ujian, dan transaksi |
| Autentikasi | Auth.js (NextAuth v5) | Mendukung Credentials dan Google OAuth dengan session aman |
| Audio & Suara | Cloudflare R2 (Audio MP3/OGG) + Web Speech API | Audio jernih dan konsisten untuk soal Listening, ditambah `SpeechRecognition` untuk latihan bicara |
| Pembayaran | Midtrans Snap + Webhook | Standar pembayaran lokal Indonesia (QRIS, VA, E-Wallet) |

## 3. Struktur Direktori Proyek

```text
src/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx                        # Landing page
│   │   ├── pricing/page.tsx                # Halaman harga & Midtrans Snap
│   │   ├── roadmap/[track]/page.tsx        # Peta jalan karier/sertifikasi
│   │   └── career/page.tsx                 # Informasi kerja luar negeri
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── onboarding/page.tsx
│   ├── (app)/
│   │   ├── layout.tsx                      # AppTopBar + Sidebar/BottomNav
│   │   ├── courses/page.tsx                # Pilih jalur bahasa
│   │   ├── curriculum/[[...lang]]/page.tsx # Peta unit & pelajaran
│   │   ├── learn/[lessonId]/page.tsx       # Workspace sesi latihan
│   │   ├── learn/[lessonId]/complete/page.tsx
│   │   ├── grammar/page.tsx
│   │   ├── grammar/[id]/page.tsx
│   │   ├── flashcards/page.tsx
│   │   ├── review/page.tsx                 # Antrean SRS harian
│   │   ├── mistakes/page.tsx               # Klinik kesalahan
│   │   ├── exam/[langCode]/[levelCode]/page.tsx
│   │   ├── quests/page.tsx
│   │   ├── leaderboard/page.tsx
│   │   ├── kana/[[...script]]/page.tsx     # Studio Jepang
│   │   ├── pinyin/page.tsx                 # Studio Mandarin
│   │   ├── alfabet/[lang]/page.tsx         # Studio EN, DE, FR
│   │   └── hangul/[[...script]]/page.tsx   # Studio Korea (Baru)
│   └── api/
│       ├── curriculum/                     # GET kurikulum, grammar, lesson
│       ├── exercises/                      # POST submit latihan & mistakes
│       ├── srs/                            # GET due, POST review
│       ├── exams/                          # POST start/submit, GET history/result
│       ├── scripts/                        # Progress tracing Kana & Hangul
│       ├── gamification/                   # Quests & Leaderboard
│       └── billing/midtrans/               # Snap token & Webhook notification
├── modules/
│   ├── core-learning/                      # ExerciseRenderer, SRS engine, Exam engine
│   ├── gamification/                       # XP calculator, Streak, Quest checker
│   ├── billing/                            # Entitlement guard (Free vs Pro)
│   └── languages/
│       ├── registry.ts                     # Registrasi metadata 6 bahasa
│       ├── ja/                             # Kana data & stroke paths
│       ├── zh/                             # Pinyin & tone helpers
│       └── ko/                             # Hangul Unicode composer, Jamo strokes, Batchim rules
├── components/
│   ├── ui/                                 # Button3D, Sheet, Tabs, Skeleton, Input
│   └── mascot/                             # MascotBubble & state ekspresi
└── lib/
    ├── prisma.ts
    ├── auth.ts
    ├── midtrans.ts
    └── haptics.ts
```

## 4. Desain Skema Database (PostgreSQL / Prisma)

Berikut entitas inti dan relasinya agar mendukung 6 bahasa, SRS, Mistake Clinic, Exam CBT, dan Billing:

| Model / Tabel | Kolom Kunci | Fungsi & Relasi |
| :--- | :--- | :--- |
| `User` | `id`, `email`, `name`, `activeLangCode`, `xpTotal`, `streakCount`, `lastStudyDate`, `tier` (`FREE`/`PRO`), `proExpiresAt` | Profil pengguna, bahasa aktif, dan status langganan |
| `Language` | `code` (PK: `ja`, `en`, `de`, `fr`, `zh`, `ko`), `name`, `certName`, `scriptRoute`, `isActive` | Master bahasa yang terdaftar di platform |
| `Level` | `id`, `languageCode`, `code` (`N5`, `TOPIK1`, `EPS_CBT`), `order`, `isProOnly`, `examConfigJson` | Level sertifikasi, flag paywall Pro, dan konfigurasi ujian |
| `Unit` & `Lesson` | `id`, `levelId`, `title`, `order`, `xpReward`, `estimatedMinutes` | Struktur kurikulum terurut |
| `Exercise` | `id`, `lessonId`, `type`, `promptJson`, `optionsJson`, `answerJson`, `audioUrl`, `explanation` | Soal latihan fleksibel berbasis JSON tervalidasi Zod |
| `GrammarPoint` | `id`, `languageCode`, `levelCode`, `pattern`, `summary`, `examplesJson`, `honorificsJson` | Materi tata bahasa + perbandingan kesopanan untuk Korea |
| `Flashcard` | `id`, `languageCode`, `levelCode`, `front`, `reading`, `pronunciationNote`, `meaning`, `audioUrl` | Kosakata dasar, termasuk catatan bunyi *Batchim* untuk Korea |
| `UserSrsCard` | `id`, `userId`, `flashcardId`, `easeFactor`, `intervalDays`, `repetitions`, `dueAt`, `lastReviewedAt` | Jadwal pengulangan SM-2 per kartu per pengguna |
| `UserMistake` | `id`, `userId`, `exerciseId`, `wrongCount`, `consecutiveCorrect`, `resolvedAt` | Antrean Klinik Kesalahan (indeks pada `userId, resolvedAt`) |
| `ExamAttempt` | `id`, `userId`, `levelId`, `startedAt`, `submittedAt`, `scoresJson`, `totalScore`, `isPassed` | Sesi dan riwayat simulasi ujian |
| `SubscriptionTx` | `id`, `userId`, `orderId` (unique), `planCode`, `amount`, `status`, `midtransRawJson` | Pencatatan transaksi dan idempotency webhook Midtrans |

## 5. Kontrak API Utama

Seluruh endpoint mengembalikan format respons seragam `{ success: boolean, data?: T, error?: { code, message } }` dan dilindungi middleware sesi.

| Endpoint | Method | Fungsi |
| :--- | :--- | :--- |
| `/api/curriculum?lang=ko` | `GET` | Mengambil daftar level, unit, status kunci Pro, dan progres selesai pengguna |
| `/api/curriculum/lessons/:id` | `GET` | Memuat daftar soal sesi belajar (tanpa mengekspos kunci jawaban mentah jika mode ketat) |
| `/api/exercises/submit` | `POST` | Memvalidasi jawaban soal; jika salah otomatis upsert ke `UserMistake` |
| `/api/curriculum/lessons/:id/complete` | `POST` | Menandai pelajaran selesai, menambah XP, memperbarui Streak, dan memasukkan kosakata baru ke `UserSrsCard` |
| `/api/srs/due?lang=ko` | `GET` | Mengambil kartu yang `dueAt <= NOW()` maksimal 20 kartu per sesi |
| `/api/srs/review` | `POST` | Memproses rating (`again`/`hard`/`good`/`easy`) dan menghitung `dueAt` baru |
| `/api/exercises/mistakes` | `GET` | Mengambil daftar soal belum terselesaikan di Klinik Kesalahan |
| `/api/exercises/mistakes/submit` | `POST` | Mengevaluasi ulang soal salah; tandai selesai setelah 2 kali benar berturut-turut |
| `/api/exams/start` | `POST` | Memulai sesi `ExamAttempt`, mencatat `startedAt`, dan mengembalikan paket soal acak |
| `/api/exams/submit` | `POST` | Menghitung skor per skill, cek batas waktu server, dan menetapkan status `isPassed` |
| `/api/billing/midtrans/checkout` | `POST` | Membuat `SubscriptionTx` pending dan meminta Snap Token ke Midtrans |
| `/api/billing/midtrans/webhook` | `POST` | Memverifikasi signature SHA-512 Midtrans dan memperpanjang `User.proExpiresAt` |

## 6. Desain Mesin Inti dan Modul Bahasa Korea

### 6.1 Hangul Unicode Composer dan Decomposer (`src/modules/languages/ko/hangul.ts`)
Alih-alih menyimpan ribuan kombinasi suku kata Hangul di database, Syllable Block Builder memanfaatkan standar blok Unicode Hangul (`U+AC00` sampai `U+D7A3`):

```ts
const HANGUL_BASE = 0xac00;
const CHOSEONG = [
  'ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
];
const JUNGSEONG = [
  'ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'
];
const JONGSEONG = [
  '','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
];

export function composeHangul(choIdx: number, jungIdx: number, jongIdx = 0): string {
  const codePoint = HANGUL_BASE + (choIdx * 21 + jungIdx) * 28 + jongIdx;
  return String.fromCharCode(codePoint);
}
```

### 6.2 Penanganan IME Keyboard (`isComposing`)
Pada komponen input latihan ketik (`TypingExerciseInput`), event `onKeyDown` wajib memeriksa `e.nativeEvent.isComposing || e.keyCode === 229` sebelum memicu submit saat tombol `Enter` ditekan. Ini mencegah suku kata Hangul terakhir (seperti `한` yang sedang diketik) terpotong atau terkirim ganda.

### 6.3 Algoritma Spaced Repetition (SM-2 Modifikasi)
- **Again (0):** `repetitions = 0`, `intervalDays = 0` (muncul lagi 10 menit kemudian / di akhir sesi), `easeFactor = max(1.3, easeFactor - 0.2)`.
- **Hard (1):** `intervalDays = max(1, round(intervalDays * 1.2))`, `easeFactor = max(1.3, easeFactor - 0.15)`.
- **Good (2):** `repetitions += 1`; jika rep 1 maka 1 hari, rep 2 maka 6 hari, selanjutnya `round(intervalDays * easeFactor)`.
- **Easy (3):** `repetitions += 1`, `intervalDays = round(nextGoodInterval * 1.3)`, `easeFactor += 0.15`.

### 6.4 Konfigurasi Mesin Ujian untuk TOPIK dan EPS-TOPIK
Setiap `Level` menyimpan JSON konfigurasi ujian (`examConfigJson`) sehingga satu mesin ujian dapat menjalankan semua sertifikasi:
- **TOPIK I:** `{ durationMinutes: 100, sections: ["listening", "reading"], maxScore: 200, passThreshold: 80 }`
- **TOPIK II:** `{ durationMinutes: 180, sections: ["listening", "writing", "reading"], maxScore: 300, passThreshold: 120 }`
- **EPS-TOPIK CBT:** `{ durationMinutes: 50, sections: ["reading", "listening"], totalQuestions: 40, maxScore: 200, passThreshold: 110 }`

### 6.5 Kontrol Akses Paywall (Entitlement Guard)
Pengecekan status Pro dilakukan di dua tempat:
1. **Middleware / Service Layer Backend:** Setiap request ke `/api/curriculum/lessons/:id` dan `/api/exams/start` mengecek `level.isProOnly`. Jika bernilai `true` dan `user.proExpiresAt < NOW()`, API langsung mengembalikan status `403 FORBIDDEN` dengan kode `PRO_REQUIRED`.
2. **UI Guard Frontend:** Menampilkan ikon gembok dan `TierUpgradeBanner` yang mengarah ke `/pricing` dengan konteks level yang diklik pengguna.

## 7. Strategi Deployment dan Skalabilitas

- **Frontend & API:** Deploy di **Vercel** (region Singapura `sin1` agar latensi rendah bagi pengguna Indonesia).
- **Database:** PostgreSQL terkelola di **Neon** atau **Supabase** (region Singapura) dengan connection pooling aktif untuk serverless functions.
- **Asset Audio & Ilustrasi:** Simpan file audio pelafalan native (khususnya Listening TOPIK/EPS-TOPIK) di **Cloudflare R2** dengan cache CDN agresif agar bandwidth hemat dan audio dapat diputar instan tanpa delay.

# Product Requirements Document (PRD)
## Platform Pembelajaran Bahasa Asing & Persiapan Sertifikasi Internasional (Merantalk Clone + Modul Bahasa Korea)

**Versi:** 1.0  
**Target Stack:** Next.js (App Router), TypeScript, Tailwind CSS v4, PostgreSQL (Prisma), Midtrans Snap  
**Tanggal:** 16 Desember 2026

---

## 1. Ringkasan Produk dan Tujuan

Produk ini adalah platform pembelajaran bahasa asing interaktif berbasis web yang dirancang dengan fungsi dan pengalaman belajar setara dengan **Merantalk** (`merantalk.com`), lalu diperluas dengan **modul Bahasa Korea** yang mencakup jalur akademik/umum (**TOPIK I dan II**) serta jalur kerja resmi ke Korea Selatan (**EPS-TOPIK G to G**).

Tujuan utama produk ini adalah membantu pemula di Indonesia belajar bahasa asing dari nol hingga siap menghadapi ujian sertifikasi internasional secara terstruktur, menyenangkan lewat elemen gamifikasi, dan efektif lewat sistem pengulangan otomatis (*Spaced Repetition System*).

## 2. Target Pengguna dan Persona

| Persona | Profil Singkat | Kebutuhan Utama | Jalur Target |
| :--- | :--- | :--- | :--- |
| Calon Pekerja Migran (PMI) | Lulusan SMA/SMK usia 18-30 tahun yang menargetkan program kerja luar negeri | Belajar dari huruf dasar hingga simulasi ujian kerja berbatas waktu dengan biaya terjangkau | Jepang (JLPT N4/N3), Korea (EPS-TOPIK) |
| Calon Mahasiswa / Profesional | Mahasiswa atau pekerja muda yang mengincar beasiswa atau karier global | Kurikulum bertingkat sesuai standar resmi, latihan tata bahasa mendalam, dan simulasi ujian skor penuh | Inggris (CEFR/TOEFL), Jerman (Goethe), Prancis (DELF), Mandarin (HSK), Korea (TOPIK I-II) |
| Pembelajar Mandiri Pemula | Pengguna kasual yang ingin belajar konsisten 10-15 menit per hari | Sesi belajar singkat, pengingat ulasan otomatis, XP, streak, dan antarmuka yang tidak membingungkan | Semua jalur bahasa |

## 3. Cakupan 6 Jalur Bahasa dan Model Freemium

Seluruh jalur bahasa berjalan di atas satu mesin kurikulum yang seragam. Satu langganan **Pro** membuka semua level lanjutan di seluruh bahasa tanpa biaya tambahan per bahasa.

| Bahasa | Kode | Sertifikasi Resmi | Studio Aksara / Fonetik | Level Gratis | Level Pro |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Jepang | `ja` | JLPT N5 sampai N1 | Kana Studio (`/kana`) + Tracing Pad | JLPT N5, N4, N3 | JLPT N2, N1 |
| Inggris (US) | `en` | CEFR A1-C2 / TOEFL iBT | Alphabet & Latin Phonics (`/alfabet/en`) | CEFR A1, A2, B1 | CEFR B2, C1, C2, TOEFL |
| Jerman | `de` | CEFR A1-C2 / Goethe-Zertifikat | Alphabet & Umlaut (`/alfabet/de`) | CEFR A1, A2, B1 | CEFR B2, C1, C2 |
| Prancis | `fr` | CEFR A1-C2 / DELF-DALF | Alphabet & Aksentuasi (`/alfabet/fr`) | CEFR A1, A2, B1 | CEFR B2, C1, C2 |
| Mandarin | `zh` | HSK 1 sampai HSK 6 | Pinyin & Nada Studio (`/pinyin`) | HSK 1, 2, 3 | HSK 4, 5, 6 |
| Korea (Baru) | `ko` | TOPIK I-II (1-6) & EPS-TOPIK | Hangul Studio (`/hangul`) + Syllable Builder | TOPIK 1-3, Dasar EPS-TOPIK | TOPIK 4-6, Tryout CBT EPS-TOPIK |

## 4. Kebutuhan Fungsional per Modul

### 4.1 Autentikasi, Onboarding, dan Peta Jalan (`/welcome`, `/onboarding`, `/roadmap`)
- Pengguna dapat mendaftar dan masuk memakai Email/Password atau Google OAuth.
- Alur onboarding menanyakan bahasa pilihan pertama, tujuan belajar (kerja luar negeri, kuliah, atau umum), level kemampuan awal, dan target menit belajar harian.
- Halaman `/roadmap/:track` menampilkan alur sertifikasi dari nol hingga level target beserta estimasi durasi belajar dan tautan langsung ke unit kurikulum.

### 4.2 Kurikulum dan Workspace Belajar (`/curriculum`, `/learn/:id`)
- Struktur hierarki konten: `Language -> Level -> Unit -> Lesson -> Exercises`.
- Setiap sesi `/learn/:id` menyajikan 8 hingga 15 soal interaktif berurutan dengan bilah progres di atas dan panel umpan balik (*feedback footer*) di bawah.
- Tipe soal yang didukung:
  - Pilihan ganda teks dan terjemahan (`multiple_choice`).
  - Pilihan ganda berbasis audio (`listening_choice`).
  - Susun kata/kalimat (`word_order`).
  - Isian singkat dan dikte (`fill_blank`, `typing`).
  - Latihan pengucapan berbasis mikrofon (`speaking`) dengan visualisasi gelombang suara.
  - Pengenalan aksara dan penulisan goresan (`script_tracing`).
- Di akhir sesi (`/learn/:id/complete`), sistem menampilkan perolehan XP, akurasi, pembaruan streak, dan animasi maskot.

### 4.3 Studio Aksara dan Fonetik (Fokus Khusus: Hangul Studio `/hangul`)
Selain meniru `/kana` (Hiragana/Katakana + tracing), `/pinyin` (nada dan Hanzi), dan `/alfabet/:lang`, modul Bahasa Korea menambahkan fitur khusus di `/hangul`:
- **Peta 40 Jamo Hangul:** Pembagian jelas antara 14 konsonan dasar, 5 konsonan ganda (*ssang-jaeum*), 10 vokal dasar, dan 11 vokal gabungan (*bokhap-moeum*).
- **Kanvas Tracing Goresan:** Latihan menulis setiap Jamo dengan panduan arah goresan (*stroke order*) berbasis SVG/Canvas yang mendukung sentuhan jari di ponsel.
- **Perakit Suku Kata (*Syllable Block Builder*):** Alat interaktif untuk menggabungkan *Choseong* (konsonan awal) + *Jungseong* (vokal) + *Jongseong / Batchim* (konsonan akhir opsional) menjadi blok Hangul utuh secara langsung (contoh: `ㅎ + ㅏ + ㄴ = 한`) lengkap dengan audio pelafalan `ko-KR`.
- **Klinik Pelafalan *Batchim*:** Materi dan latihan khusus perubahan bunyi konsonan akhir (*liaison/yeon-eum*, nasalisasi, dan aspirasi) yang sering menjadi jebakan bagi pemula Indonesia.

### 4.4 Tata Bahasa (`/grammar`, `/grammar/:id`)
- Daftar poin tata bahasa yang dapat difilter berdasarkan bahasa dan level sertifikasi.
- Halaman detail memuat rumus pola kalimat, penjelasan penggunaan dalam bahasa Indonesia yang ringkas, contoh kalimat ber-audio, catatan kesalahan umum, dan 2-3 soal cek pemahaman instan.
- Untuk Bahasa Korea, setiap poin tata bahasa kata kerja/sifat menyertakan tabel perbandingan tingkat kesopanan (*Banmal*, *Haeyoche* `-아/어요`, dan *Hasipsioche* `-습니다/ㅂ니다`).

### 4.5 Flashcard dan Spaced Repetition System (`/flashcards`, `/review`)
- Setiap kosakata baru dari pelajaran yang selesai otomatis masuk ke dek SRS pengguna.
- Halaman `/review` mengambil daftar kartu jatuh tempo (`/api/srs/due`). Pengguna menilai daya ingatnya lewat 4 tombol: **Ulangi (Again)**, **Sulit (Hard)**, **Bagus (Good)**, dan **Mudah (Easy)**.
- Kartu kosakata Korea menampilkan Hangul, Romanisasi opsional (bisa disembunyikan agar pengguna tidak bergantung pada huruf Latin), pelafalan aktual jika terkena aturan *Batchim*, arti bahasa Indonesia, dan tombol putar audio.

### 4.6 Klinik Kesalahan (`/mistakes`)
- Setiap soal yang dijawab salah di `/learn/:id` otomatis dicatat ke antrean kesalahan pengguna.
- Pengguna dapat membuka `/mistakes` kapan saja untuk mengulang soal yang pernah salah. Soal akan terhapus dari daftar kesalahan setelah dijawab benar dua kali berturut-turut.

### 4.7 Simulasi Ujian Kesiapan (`/exam/:langCode/:levelCode`)
- Mode ujian berbatas waktu (*countdown timer*) yang mengunci bantuan kamus/hint.
- Setelah selesai, pengguna menerima laporan hasil: skor total, status lulus (`PASSED` / `RETRY`), rincian skor per skill (Listening, Reading, Writing, Speaking sesuai format ujian), pembahasan soal, dan riwayat percobaan sebelumnya.
- **Format Khusus Korea:**
  - **TOPIK I (Level 1-2):** Listening + Reading (skor maksimal 200; lulus Level 1 minimal 80, Level 2 minimal 140).
  - **TOPIK II (Level 3-6):** Listening + Writing + Reading (skor maksimal 300; pembagian level 3 sampai 6 berdasarkan ambang skor).
  - **EPS-TOPIK CBT:** 20 soal Reading + 20 soal Listening dalam 50 menit, dilengkapi kategori soal gambar kerja, rambu keselamatan pabrik, dan percakapan tempat kerja.

### 4.8 Gamifikasi (`/quests`, `/leaderboard`)
- **XP & Streak:** Pencatatan aktivitas harian dengan perlindungan *Streak Freeze* opsional.
- **Misi Harian (`/quests`):** 3 misi otomatis per hari (misal: selesaikan 2 pelajaran, ulas 15 kartu SRS, raih 50 XP) dengan hadiah peti misi.
- **Leaderboard (`/leaderboard`):** Papan peringkat mingguan berbasis XP untuk mendorong konsistensi belajar.
- **Lencana Pencapaian:** Badge otomatis untuk tonggak tertentu (misal: menguasai 40 Jamo Hangul, 7 hari streak, lulus simulasi TOPIK 1).

### 4.9 Langganan dan Pembayaran (`/pricing`)
- Halaman perbandingan paket Gratis vs Pro dengan pilihan siklus tagihan (Bulanan, 6 Bulan, Tahunan).
- Checkout memakai **Midtrans Snap** (QRIS, Virtual Account, E-Wallet, Kartu Kredit).
- Aktivasi paket Pro terjadi otomatis begitu webhook Midtrans mengonfirmasi pembayaran berhasil, tanpa perlu unggah bukti transfer manual.

## 5. Kebutuhan Non-Fungsional

- **Performa:** Halaman landing dan katalog kurikulum dirender secara Server-Side / Static Generation (LCP di bawah 2,5 detik). Transisi soal di sesi belajar harus terasa instan (di bawah 100ms setelah data sesi dimuat).
- **Dukungan IME & Tipografi Multi-Aksara:** Wajib memuat font `Noto Sans KR`, `Noto Sans JP`, dan `Noto Sans SC` secara optimal, serta menangani `CompositionEvent` (`isComposing`) agar input keyboard Hangul, Kana, dan Pinyin tidak terpotong saat pengguna menekan Enter.
- **Mobile-First:** Minimal 70% pengguna belajar dari ponsel; seluruh area klik, tombol 3D, dan kanvas tracing harus nyaman digunakan dengan satu tangan.
- **Keamanan & Validasi:** Seluruh input divalidasi dengan Zod di sisi klien dan server. Skor ujian dan penyelesaian pelajaran diverifikasi di backend agar XP dan kelulusan tidak dapat dimanipulasi dari browser.

## 6. Kriteria Penerimaan MVP

1. Pengguna dapat menyelesaikan alur penuh: daftar akun, memilih Bahasa Korea, berlatih di Hangul Studio (tracing dan Syllable Builder), menyelesaikan 1 pelajaran penuh, mengulas kartu di SRS Review, dan memperbaiki soal di Mistake Clinic.
2. Pengguna dapat mengerjakan simulasi ujian TOPIK I atau EPS-TOPIK CBT dengan timer aktif dan melihat rincian skor lulus/tidak lulus.
3. Pembatasan level Gratis vs Pro bekerja konsisten di frontend dan backend, serta terbuka otomatis setelah transaksi uji coba di Midtrans Sandbox berhasil.

# UI/UX Design Specification
## Platform Pembelajaran Bahasa Asing Interaktif (Merantalk Clone + Modul Bahasa Korea)

**Versi:** 1.0  
**Tanggal:** 16 Desember 2026

---

## 1. Prinsip Desain dan Karakter Visual

Antarmuka dirancang agar terasa **ramah pemula, taktil seperti aplikasi game, namun tetap serius sebagai alat persiapan ujian sertifikasi**. Pendekatan ini menyeimbangkan semangat belajar harian (warna cerah, tombol 3D, maskot ekspresif) dengan kejelasan bacaan saat pengguna menghadapi materi tata bahasa atau simulasi ujian berbatas waktu.

Prinsip inti:
- **Fokus Satu Aksi per Layar:** Di dalam sesi belajar (`/learn/:id`) dan ujian (`/exam/...`), navigasi utama disembunyikan agar perhatian penuh tertuju pada soal.
- **Umpan Balik Instan dan Taktil:** Setiap klik tombol utama memberikan efek tekan 3D (*bottom border press*) disertai getaran ringan (*haptics*) di perangkat seluler, serta transisi warna jelas saat jawaban benar atau salah.
- **Keterbacaan Aksara Non-Latin yang Utama:** Aksara Hangul, Kana, dan Hanzi selalu dirender dengan ukuran font lebih besar dan *line-height* lebih lega dibanding teks Latin agar detail goresan mudah dibedakan pemula.

## 2. Design Tokens

### 2.1 Palet Warna

| Token | Light Mode | Dark Mode | Penggunaan |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` | `#0F172A` | Latar belakang utama halaman |
| `--bg-surface` | `#FFFFFF` | `#1E293B` | Kartu pelajaran, panel soal, modal |
| `--border-subtle` | `#E2E8F0` | `#334155` | Garis tepi kartu dan pemisah |
| `--text-primary` | `#0F172A` | `#F8FAFC` | Judul, teks soal utama |
| `--text-secondary` | `#475569` | `#94A3B8` | Penjelasan, label sekunder, romanisasi |
| `--brand-primary` | `#2563EB` | `#3B82F6` | Tombol aksi utama, indikator aktif |
| `--brand-shadow` | `#1D4ED8` | `#1E40AF` | Bayangan bawah tombol 3D primer |
| `--state-success` | `#16A34A` | `#22C55E` | Jawaban benar, status lulus ujian |
| `--state-danger` | `#DC2626` | `#EF4444` | Jawaban salah, peringatan waktu habis |
| `--state-warning` | `#D97706` | `#F59E0B` | Streak api, pengingat SRS jatuh tempo |

### 2.2 Warna Aksen per Jalur Bahasa
Setiap jalur bahasa memiliki warna aksen identitas pada kartu kursus, header kurikulum, dan lencana level:
- **Jepang (`ja`):** Merah Sakura `#E11D48`
- **Inggris (`en`):** Biru Royal `#2563EB`
- **Jerman (`de`):** Kuning Amber `#D97706`
- **Prancis (`fr`):** Indigo `#4F46E5`
- **Mandarin (`zh`):** Merah Vermilion `#DC2626`
- **Korea (`ko`):** Biru Taegeuk `#0284C7` (dipasangkan dengan aksen hangat `#E11D48` pada indikator vokal vs konsonan di Hangul Studio)

### 2.3 Tipografi

| Peran | Font Family | Ukuran & Bobot | Catatan |
| :--- | :--- | :--- | :--- |
| UI & Heading | `Plus Jakarta Sans` | 14px-32px (500-800) | Karakter modern, sangat jelas untuk antarmuka berbahasa Indonesia |
| Angka, Timer, Skor | `JetBrains Mono` | 13px-20px (500-700) | Memakai `tabular-nums` agar timer ujian tidak bergeser |
| Aksara Korea | `Noto Sans KR` | 18px-48px (400-700) | Ukuran 24px+ untuk kartu soal dan 48px+ di Hangul Studio |
| Aksara Jepang | `Noto Sans JP` | 18px-48px (400-700) | Mendukung Furigana di atas Kanji |
| Aksara Mandarin | `Noto Sans SC` | 18px-48px (400-700) | Dipasangkan dengan Pinyin bernada di atas Hanzi |

## 3. Sistem Komponen Inti

### 3.1 `Button3D`
Komponen tombol khas platform belajar interaktif:
- Memiliki `border-b-4` berwarna lebih gelap dari warna isi tombol.
- Saat ditekan (`active:translate-y-[3px] active:border-b-0`), tombol bergerak turun secara fisik dan memicu `navigator.vibrate(10)` di ponsel yang mendukung.
- Varian: `primary`, `success`, `danger`, `secondary` (outline), dan `pro` (gradien emas/biru lembut).

### 3.2 `MascotBubble`
- Karakter maskot kecil yang muncul di pojok atas/bawah pada momen penting: penyambutan onboarding, petunjuk singkat di soal sulit, selebrasi selesai pelajaran, dan penyemangat di Klinik Kesalahan.
- Minimal 4 state ekspresi: `idle`, `happy`, `thinking`, dan `encouraging`.

### 3.3 `LessonFeedbackFooter`
- Bar tetap di bagian bawah layar sesi `/learn/:id`.
- **State Netral:** Tombol "Periksa" nonaktif hingga pengguna memilih/mengetik jawaban.
- **State Benar:** Latar berubah menjadi hijau lembut, menampilkan ikon centang, pesan singkat, dan tombol 3D hijau "Lanjut".
- **State Salah:** Latar berubah menjadi merah lembut, menampilkan jawaban yang benar beserta penjelasan 1-2 kalimat mengapa jawaban tersebut benar, lalu tombol "Mengerti & Lanjut".

### 3.4 `VoiceVisualizer`
- Komponen gelombang audio 5-7 batang vertikal yang bereaksi saat audio soal Listening diputar atau saat pengguna merekam suara di latihan Speaking.
- Dilengkapi tombol kecepatan putar `1.0x` dan `0.75x` (mode lambat sangat membantu pemula mendengar pemisahan bunyi *Batchim* Korea).

## 4. Peta Layar dan Alur Pengalaman Pengguna (UX Flow)

### 4.1 Navigasi Aplikasi (`AppTopBar` & Nav Responsif)
- **Desktop:** Sidebar kiri tetap (lebar 240px) berisi menu: **Belajar** (`/curriculum`), **Aksara** (dinamis sesuai bahasa aktif: `/hangul`, `/kana`, `/pinyin`, atau `/alfabet/:lang`), **Tata Bahasa** (`/grammar`), **Ulasan SRS** (`/review` dengan badge jumlah kartu jatuh tempo), **Klinik Salah** (`/mistakes`), **Ujian** (`/exam`), **Misi** (`/quests`), dan **Peringkat** (`/leaderboard`).
- **Mobile:** Top bar ringkas (Pemilih Bahasa + bendera, Streak api, Total XP, tombol Pro) dan Bottom Navigation Bar dengan 5 tab utama (Belajar, Aksara, Ulasan, Ujian, Lainnya/Sheet).

### 4.2 Halaman Kurikulum (`/curriculum`)
- Bagian atas menampilkan **Course Switcher** dan indikator progres level aktif (misal: `Korea - TOPIK I (Level 1)` dengan progress bar).
- Daftar Unit disusun vertikal seperti jalur bertahap. Setiap kartu pelajaran menampilkan status: **Selesai** (centang), **Aktif Sekarang** (sorotan berdenyut lembut), **Terkunci Urutan**, atau **Khusus Pro** (ikon mahkota + pemicu modal upgrade).
- Di sisi kanan (desktop) atau kartu ringkas atas (mobile) terdapat widget **Target Harian**, **Antrean SRS**, dan **Akses Cepat Klinik Kesalahan**.

### 4.3 Hangul Studio (`/hangul`) - Desain Khusus Modul Korea
Halaman ini dibagi menjadi 3 tab utama menggunakan Radix Tabs:

1. **Tab 1: Peta Jamo & Tracing**
   - Grid tombol kartu Jamo yang dipisahkan warnanya: Konsonan Dasar (biru), Konsonan Ganda (biru tua), Vokal Dasar (merah muda/koral), Vokal Gabungan (oranye hangat).
   - Mengetuk satu huruf membuka **Drawer/Sheet Tracing** berisi: audio pelafalan normal & lambat, padanan bunyi bahasa Indonesia, animasi urutan goresan bernomor, dan kanvas sentuh untuk berlatih menulis langsung.
2. **Tab 2: Perakit Suku Kata (*Syllable Block Builder*)**
   - Area pratinjau besar di tengah yang menampilkan blok Hangul hasil rakitan (ukuran 72px) lengkap dengan tombol putar suara dan romanisasi.
   - Di bawahnya terdapat 3 strip pemilih horizontal: **Awal (Choseong)**, **Tengah (Jungseong)**, dan **Akhir / Batchim (Jongseong - Opsional)**.
   - Saat pengguna mengganti salah satu komponen, blok Hangul langsung terbentuk ulang secara mulus dengan indikator warna bagian mana yang konsonan dan mana yang vokal.
3. **Tab 3: Lab Bunyi *Batchim***
   - Daftar kartu interaktif aturan perubahan bunyi (misal: `한국어` ditulis *han-guk-eo* tetapi dilafalkan `[한구거]` *han-gu-geo*).
   - Tiap kartu menyediakan tombol perbandingan audio dan 1 kuis tebak pelafalan cepat.

### 4.4 Workspace Sesi Belajar (`/learn/:id`)
- Header: Tombol keluar (dengan konfirmasi agar progres tidak hilang tak sengaja), progress bar animasi halus, dan penghitung kombo jawaban benar.
- Konten Tengah: Maksimal lebar `640px` (*centered*), ruang kosong lega, tampilan soal besar di atas, dan area interaksi (pilihan kartu, bank kata yang bisa diklik/drag, atau kolom ketik) di bawahnya.
- Footer: `LessonFeedbackFooter` yang terikat dengan shortcut keyboard (`1-4` untuk pilih opsi, `Enter` untuk periksa/lanjut dengan proteksi `isComposing`).

### 4.5 Simulasi Ujian CBT (`/exam/:langCode/:levelCode`)
- **Layar Pra-Ujian:** Menampilkan format ujian (misal: EPS-TOPIK CBT: 40 soal, 50 menit, 20 Reading + 20 Listening), ambang kelulusan, dan riwayat skor percobaan sebelumnya.
- **Layar Ujian Aktif:**
  - Top bar menampilkan nomor soal, **Countdown Timer** (`JetBrains Mono`), dan tombol navigasi peta nomor soal (Grid 1-40 agar peserta bisa melompat antar soal layaknya sistem CBT asli).
  - Pada bagian Listening, setiap soal membatasi pemutaran audio (maksimal 2 kali putar seperti ujian resmi TOPIK/EPS-TOPIK) disertai indikator sisa putar.
- **Layar Hasil Ujian:** Kartu status besar (`LULUS` atau `BELUM LULUS`), grafik batang skor per kemampuan (Reading, Listening, Writing), serta daftar pembahasan tiap soal yang bisa difilter khusus jawaban salah.

### 4.6 Halaman Harga (`/pricing`)
- Toggle siklus tagihan (Bulanan vs Tahunan dengan lencana hemat).
- 2 kartu berdampingan: **Gratis Selamanya** dan **Pro** (kartu Pro diberi sorotan tepi aksen).
- Menekankan poin nilai jual utama: satu langganan Pro membuka semua 6 bahasa sekaligus (termasuk TOPIK 4-6 dan Tryout CBT EPS-TOPIK).
- Klik tombol langganan langsung membuka popup **Midtrans Snap** tanpa memindahkan pengguna ke halaman eksternal yang membingungkan.

## 5. Animasi dan Aksesibilitas

- **Reduced Motion:** Semua animasi Framer Motion (transisi soal, efek peti hadiah, lompatan maskot) wajib membungkus aplikasi dengan `<MotionConfig reducedMotion="user">` agar aman bagi pengguna yang sensitif terhadap gerakan.
- **Kontras & Target Sentuh:** Rasio kontras teks minimal 4.5:1 (WCAG AA). Seluruh elemen interaktif di ponsel memiliki ukuran sentuh minimal `44x44px`.
- **Keyboard First di Desktop:** Pengguna dapat menyelesaikan seluruh sesi `/learn` dan `/review` tanpa menyentuh mouse (tombol angka untuk pilihan ganda, `Spasi` untuk putar ulang audio atau balik flashcard, dan `Enter` untuk lanjut).

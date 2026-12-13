# BelajarPas — Kuis Gaya Belajar (Dokumentasi 3A & 3B)

Dokumen ini merangkum hasil perancangan dan prototipe aplikasi mini serta rencana landing page untuk produk fiktif **BelajarPas — Kuis Gaya Belajar** (target pengguna: siswa SMA dan mahasiswa).

---

## 3A. Aplikasi Mini (Kuis 8 Soal, Formulir Nama/Email, & Hasil)

### 1. Tautan Demo & Cara Menjalankan
Prototipe aplikasi sudah dibangun dan siap dijalankan secara lokal (tanpa instalasi library, tanpa login, dan tanpa basis data):
- **File utama:** `index.html`
- **Styling:** `styles.css`
- **Logika kuis & dummy form:** `app.js`

**Cara membuka di browser:**
1. Klik dua kali `index.html` di folder proyek, **atau**
2. Jalankan server lokal di folder proyek:
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.

> **Catatan tentang tangkapan layar:** Pada sesi ini, pengambilan tangkapan layar otomatis melalui Chrome DevTools dan Edge headless tidak dapat dijalankan di lingkungan sandbox. Silakan buka `index.html` di browser Anda untuk mengambil 3 tangkapan layar utama:
> 1. **Halaman Landing (Beranda)**
> 2. **Tampilan Soal Kuis (contoh: Pertanyaan 1 dari 8 dengan progress bar)**
> 3. **Formulir Nama/Email (dummy) & Halaman Hasil Gaya Belajar + Tips**

---

### 2. Tools yang Digunakan
- **AI Coding Assistant (Antigravity):** Untuk merancang konsep, menyusun copywriting landing page, membuat 8 soal kuis yang seimbang (Visual, Auditori, Kinestetik), serta membangun kode aplikasi.
- **HTML5, CSS3, & Vanilla JavaScript:** Dipilih agar aplikasi ringan, cepat dibuka di HP maupun laptop, dan tidak bergantung pada framework atau backend.
- **Node.js:** Digunakan untuk skrip verifikasi otomatis guna memastikan seluruh 8 soal, perhitungan skor V/A/K, validasi input nama/email, dan tampilan hasil berjalan tanpa error.

---

### 3. Langkah Pembuatan
1. **Menentukan alur pengguna & batasan prototipe:**
   Alur dibuat linier dalam satu halaman (*single-page flow*): `Landing Page` → `Kuis 8 Soal` → `Formulir Nama & Email (Dummy)` → `Hasil Gaya Belajar + Tips Singkat`. Data tidak disimpan ke server; nama dan email hanya dipakai sementara di memori browser (*state*) untuk menyapa pengguna di layar hasil.
2. **Menyusun 8 pertanyaan kontekstual untuk SMA & mahasiswa:**
   Setiap soal mengambil situasi belajar sehari-hari (memahami bab baru, mencatat di kelas, persiapan UTBK/UTS/UAS, menghafal konsep, memilih sumber belajar internet, belajar kelompok, pemicu distraksi, dan cara mengingat saat ujian). Ketiga opsi pada tiap soal dipetakan ke gaya **Visual**, **Auditori**, dan **Kinestetik** dengan urutan opsi yang diacak antar-soal agar pengguna tidak menebak pola.
3. **Membangun antarmuka landing page & kuis mobile-first dengan ilustrasi vektor & animasi (`index.html`, `styles.css`):**
   Menggunakan ikon dan ilustrasi inline SVG kustom (ornamen hero, kartu masalah, langkah cara kerja, lencana formulir, dan emblem hasil V/A/K), animasi interaktif (tab pratinjau 3 gaya belajar di Hero, *scroll-reveal*, transisi slide antar-soal, serta animasi bar skor), dan kartu fokus satu pertanyaan per layar dengan *progress bar* (`Pertanyaan X dari 8`).
4. **Mengimplementasikan logika skor & gate formulir (`app.js`):**
   Setelah soal ke-8 dijawab, pengguna diarahkan ke formulir nama dan email dengan validasi format dasar serta keterangan jelas bahwa form hanya simulasi demo. Setelah submit, aplikasi menghitung skor dominan dan menampilkan emblem vektor gaya belajar, grafik persentase V/A/K yang teranimasi, dan 4 tips belajar praktis.
5. **Verifikasi otomatis:**
   Menjalankan uji skrip di Node.js untuk memastikan seluruh elemen DOM sinkron, tab pratinjau interaktif berfungsi, dan ketiga skenario hasil (`Visual`, `Auditori`, `Kinestetik`) beserta validasi error formulir bekerja sesuai rancangan.

---

### 4. Prompt Utama yang Dipakai
Berikut contoh rangkaian prompt inti yang digunakan untuk mengarahkan AI dari tahap konsep hingga implementasi:

1. **Prompt Perancangan Konsep & Soal:**
   > *"Rancang alur aplikasi mini kuis gaya belajar bernama 'BelajarPas' untuk siswa SMA dan mahasiswa Indonesia. Buat 8 pertanyaan berbasis situasi belajar nyata (persiapan UTBK, kuliah, catatan kelas, belajar kelompok). Setiap pertanyaan memiliki 3 pilihan jawaban yang masing-masing merepresentasikan gaya belajar Visual, Auditori, dan Kinestetik dengan urutan acak. Sertakan deskripsi singkat dan 4 tips belajar praktis untuk masing-masing hasil."*

2. **Prompt Pembuatan Prototipe Web:**
   > *"Bangun prototipe web sederhana menggunakan HTML, CSS, dan Vanilla JS tanpa backend/database. Alurnya: Landing page singkat -> klik CTA masuk ke kuis 1 soal per layar dengan progress bar -> setelah soal ke-8 muncul formulir dummy Nama dan Email dengan validasi ringan -> setelah submit tampilkan sapaan nama pengguna, hasil gaya belajar dominan, persentase V/A/K, dan tips singkat. Pastikan responsif untuk layar HP."*

3. **Prompt Perbaikan Copy & UX:**
   > *"Sesuaikan bahasa agar terasa akrab bagi siswa SMA dan mahasiswa, tambahkan catatan transparan di form bahwa data tidak disimpan ke server, dan pastikan tombol opsi kuis cukup besar untuk diklik di smartphone."*

---

## 3B. Rencana Landing Page — BelajarPas

### 1. Judul (Headline & Subheadline)
- **Badge kecil di atas judul:** `Gratis • 8 Pertanyaan • ± 2 Menit`
- **Judul Utama (H1):** **Belajar Lebih Cepat Tanpa Begadang Sia-sia**
- **Subjudul:** *Temukan apakah kamu tipe **Visual**, **Auditori**, atau **Kinestetik** lewat kuis singkat khusus siswa SMA dan mahasiswa — lengkap dengan tips belajar yang langsung bisa dipakai hari ini.*

### 2. Masalah (Pain Points Target Pengguna)
Bagian ini memvalidasi keluhan yang paling sering dialami siswa SMA dan mahasiswa:
- **Baca catatan berulang kali tapi cepat lupa:** Menghafal teks polos terus-menerus bikin otak cepat lelah jika sebenarnya butuh rangsangan visual, suara, atau praktik langsung.
- **Ikut cara belajar teman malah makin bingung:** Teman cocok merangkum rapi, sementara kita baru paham saat berdiskusi atau mengerjakan latihan soal.
- **Waktu mepet jelang UTBK, UTS, atau UAS:** Tanpa strategi yang cocok, jam belajar habis untuk mencoba metode yang tidak efektif.

### 3. Manfaat (Value Proposition)
Tiga manfaat utama setelah mengikuti kuis:
1. **Hasil Terukur & Jelas:** Mengetahui gaya belajar dominan (Visual, Auditori, atau Kinestetik) beserta persentase kecenderungannya.
2. **Tips Praktis Langsung Pakai:** Bukan teori panjang — langsung mendapat 4 langkah belajar konkret yang cocok untuk materi sekolah dan tugas kuliah.
3. **Ringan & Tanpa Ribet:** Cukup 8 pertanyaan singkat tanpa perlu membuat akun atau mengunduh aplikasi tambahan.

### 4. Cara Kerja
Ditampilkan dalam 3 langkah bernomor agar pengunjung merasa kuisnya cepat dan mudah:
1. **Jawab 8 Pertanyaan:** Pilih respons yang paling menggambarkan kebiasaanmu saat belajar di kelas, kampus, atau rumah.
2. **Isi Nama & Email:** Masukkan nama panggilan dan email untuk membuka ringkasan hasil personalmu (simulasi demo tanpa penyimpanan server).
3. **Dapatkan Hasil & Tips:** Lihat profil gaya belajarmu beserta rekomendasi teknik belajar harian.

### 5. Tombol ke Kuis (Call to Action / CTA)
- **CTA Primer (Hero):** `Mulai Kuis Gaya Belajar →` (kontras tinggi warna indigo `#4F46E5`, langsung terlihat *above the fold* tanpa perlu scroll).
- **CTA Navigasi (Sticky Navbar):** `Ikut Kuis` (selalu mudah dijangkau saat pengunjung sedang membaca ke bawah).
- **CTA Penutup (Bottom Banner):** `Mulai Kuis Sekarang →` (menangkap pengunjung yang sudah selesai membaca bagian Masalah, Manfaat, dan Cara Kerja).
- **Micro-copy pengurang keraguan di bawah tombol utama:** *"Tanpa login • Tanpa instal aplikasi • Cocok untuk persiapan UTBK, ujian sekolah, dan kuliah."*

### 6. Alur Pengunjung (Visitor Funnel)
1. **Masuk ke Landing Page:** Membaca judul, mengenali masalah belajarnya, melihat contoh kartu hasil, lalu klik tombol **Mulai Kuis Gaya Belajar**.
2. **Mengerjakan Kuis (Soal 1–8):** Mengisi satu pertanyaan per layar dengan *progress bar* yang jelas. Bisa kembali ke soal sebelumnya jika ingin mengubah jawaban.
3. **Mengisi Formulir Nama & Email (Dummy Gate):** Setelah soal ke-8, muncul ajakan *"Hasil gaya belajarmu sudah siap!"* untuk mengisi nama dan email (validasi format ringan, tanpa database).
4. **Melihat Halaman Hasil & Tips:** Mendapat sapaan personal, badge tipe belajar dominan, grafik persentase V/A/K, dan 4 tips belajar singkat.
5. **Aksi Lanjutan:** Klik **Ulangi Kuis** (jika ingin mencoba lagi) atau **Kembali ke Beranda**.

### 7. Catatan Tampilan di HP (Mobile UX)
Karena mayoritas siswa SMA dan mahasiswa mengakses lewat smartphone:
- **Layout 1 kolom penuh (`max-width: 820px`):** Pada layar HP, grid 2 kolom di Hero dan grid 3 kolom di bagian Masalah/Manfaat/Cara Kerja otomatis bertumpuk vertikal (`1fr`) tanpa *horizontal scroll*.
- **Tombol selebar layar (`width: 100%`) & tinggi minimal `46px–52px`:** Memudahkan jempol mengetuk CTA maupun opsi jawaban A/B/C tanpa salah pencet.
- **Satu pertanyaan per layar:** Menghindari halaman kuis yang panjang dan melelahkan saat di-scroll di HP; pengguna cukup tap opsi untuk langsung lanjut ke soal berikutnya.
- **Ukuran teks input `1rem` (16px):** Mencegah browser HP (terutama iOS Safari) melakukan *auto-zoom* saat mengetik nama dan email di formulir.
- **Sticky Navbar ringkas:** Hanya menampilkan logo `BelajarPas` dan satu tombol `Ikut Kuis` agar tidak memenuhi layar HP yang sempit.


# 🐒 Panduan Bermain CodeMonkey Play

Selamat datang di **CodeMonkey Play**! Ini adalah platform belajar pemrograman interaktif di mana kamu akan belajar nalar algoritma dasar dengan cara membantu kera (monyet) kecil untuk mengambil pisang.

Berikut adalah panduan lengkap cara memainkan game ini.

---

## 🎮 Tujuan Permainan
Tujuan utamanya adalah menuntun sang monyet dari titik awal (titik cokelat) menuju ke titik pisang (titik kuning) yang ada di **Area Permainan (Game Canvas)**.

Monyet tidak bisa bergerak sendiri, kamu harus memberinya instruksi menggunakan **Bahasa Pemrograman (Kode)**!

---

## 💻 Cara Menulis Kode
Di bagian tengah bawah layar, kamu akan melihat sebuah Editor Teks berwarna gelap. Ini adalah tempat kamu menulis instruksi.

Berikut adalah beberapa perintah dasar yang bisa sang monyet mengerti:

1. `moveForward();`
   Membuat monyet melangkah lurus satu kotak ke depan.

2. `turnRight();`
   Monyet akan memutar badan menghadap ke arah Kanan (90 derajat).

3. `turnLeft();`
   Monyet akan memutar badan menghadap ke arah Kiri (90 derajat).

*(Pastikan kamu selalu mengakhiri setiap perintah dengan tanda kurung `()` dan titik koma `;`)*

---

## 🚀 Langkah-langkah Menjalankan Kode (Contoh Level 1)
Mari kita coba jalankan Level 1:

1. **Lihat Peta (Game Canvas)**
   Amati jalur hijau di sebelah kanan layar. Hitung berapa kotak sang monyet harus maju sebelum akhirnya perlu berbelok.
   
2. **Ketik Perintahmu**
   Berdasarkan jalur di Level 1, kamu bisa mengetikkan instruksi seperti ini di Editor:
   ```javascript
   // Maju 2 langkah
   moveForward();
   moveForward();
   
   // Belok ke atas (kiri)
   turnLeft();
   
   // Maju 2 langkah lagi
   moveForward();
   moveForward();
   
   // Belok ke kanan menuju posisi pisang
   turnRight();
   
   // Ambil pisang!
   moveForward();
   ```

3. **Klik Tombol "▶ JALANKAN KODE"**
   Setelah kodemu selesai ditulis, tekan tombol hijau besar berlabel **JALANKAN KODE**. Monyet akan mulai bergerak setapak demi setapak mengikuti baris kode yang sudah kamu ketik.

---

## 🌟 Sistem Level & Akun (Guest vs Pemain)
- **Guest (Tamu):** Jika kamu bermain tanpa Akun, kamu hanya bisa mencoba **Level 1** hingga **Level 2** sebagai percobaan.
- **Login (Trainee):** Lakukan pendaftaran / Login untuk menyelamatkan progresmu dan membuka **Level 3 sampai Level 5**.
- **Versi Premium ⭐:** Bagi kamu yang ingin meningkatkan kualitas logika (*logic*) ke level tinggi, versi Premium akan membuka fitur blok tingkat lanjut seperti *Lopping (Perulangan)* dan akses dari **Level 6 hingga Level 100**.

Ikuti jalurnya perlahan, temukan algoritma terbaikmu, dan mari kumpulkan sebanyak mungkin pisang! 🍌

# Login <Badge type="warning" text="Review" />

<p class="lead">Ada dua portal terpisah. Customer masuk lewat Google atau email, admin masuk lewat portal sendiri dengan email saja.</p>

<FeatureMeta :role="['Guest', 'Member', 'Admin']" figma="https://www.figma.com" />

| | Portal customer | Portal admin |
|---|---|---|
| **Alamat** | `/masuk` | `/admin/login` |
| **Cara masuk** | Google **atau** email + password | Email + password saja |
| **Daftar akun** | Sendiri: Google, atau form email + verifikasi OTP | Dibuat oleh admin lain |
| **Lupa password** | Kode OTP ke email | Reset oleh admin lain |
| **Setelah masuk** | Halaman asal / Beranda | Dashboard admin |

::: warning Dua portal, dua sesi
Portal customer dan admin **tidak saling terhubung**. Masuk di satu portal tidak membuat masuk di portal lain.
:::

## Customer

Customer pilih salah satu cara. Keduanya berujung ke **akun yang sama** kalau email-nya sama.

| Cara | Cocok untuk |
|---|---|
| **Masuk dengan Google** | Paling cepat, tanpa password |
| **Email + password** | Yang tidak punya / tidak mau pakai akun Google |

<figure class="screen">
  <img src="/screens/masuk.png" alt="Masuk: form email dan kata sandi, tombol Masuk dengan Google" />
  <figcaption><b>Masuk</b> · dari FigCraft, halaman Authentication</figcaption>
</figure>

### Kapan diminta masuk

| Pemicu | Setelah berhasil masuk |
|---|---|
| Klik **Masuk** di navbar | Kembali ke halaman yang sedang dibuka |
| Buka halaman khusus member (Kelas saya, Pesanan, Profil) | Halaman tersebut |
| Klik **Beli** / **Tambah ke keranjang** / **Langganan** | Kembali ke produk atau paket tadi |
| Tidak ada halaman asal | Beranda |

### A. Masuk dengan Google

**Activity diagram**

<DrawioViewer src="/diagram/login-google.drawio" />

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email baru | Akun dibuat dari data Google (nama, email, foto), lalu masuk | — |
| Email sudah terdaftar (Google) | Masuk ke akun yang sama | — |
| Email sudah terdaftar lewat form email | Google ditautkan ke akun itu, data tetap | — |
| Batal di layar Google | Tetap di halaman Masuk | `Masuk dengan Google dibatalkan` |
| Gagal dari Google | Tetap di halaman Masuk | `Gagal masuk dengan Google. Coba lagi.` |
| Akun dinonaktifkan admin | Tidak bisa masuk | `Akun dinonaktifkan. Hubungi admin lewat WhatsApp.` |

### B. Masuk dengan email

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email atau password kosong | Error di field | `Masukkan email` · `Masukkan password` |
| Format email salah | Error di field | `Format email tidak valid` |
| Email atau password salah | Tetap di halaman Masuk | `Email atau password salah` |
| Akun hanya pernah masuk Google (belum punya password) | Tetap di halaman Masuk | `Akun ini masuk dengan Google. Klik Masuk dengan Google.` |
| Email belum diverifikasi | Kirim kode baru, ke Verifikasi email | `Verifikasi email dulu. Kode sudah dikirim.` |
| Akun dinonaktifkan admin | Tidak bisa masuk | `Akun dinonaktifkan. Hubungi admin lewat WhatsApp.` |
| Sukses | Ke halaman asal / Beranda | — |

### C. Daftar

Ada di halaman sendiri: [Daftar](/auth/daftar).

### D. Lupa password (OTP)

Aturan kode OTP sama dengan [verifikasi daftar](/auth/daftar#kode-otp).

| Langkah | Sistem | Pesan |
|---|---|---|
| 1. Isi email | Kirim kode 6 digit ke email, berlaku 10 menit | `Kode dikirim ke email kamu` |
| 2. Isi kode OTP | Cek kode | Salah: `Kode salah` · Habis: `Kode kedaluwarsa, kirim ulang` |
| 3. Password baru + ulangi | Simpan password, hapus semua sesi lama | `Password berhasil diubah. Silakan masuk.` |

::: tip Jangan bocorkan email terdaftar
Kalau email tidak terdaftar, pesan tetap `Kode dikirim ke email kamu`.
:::

### Keluar

| Langkah | Hasil |
|---|---|
| Klik **Keluar** di menu akun | Sesi dihapus, kembali ke Beranda |

## Admin

Portal admin terpisah dan **tidak ada tombol Google**. Tidak ada daftar dan lupa password sendiri.

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email atau password kosong | Error di field | `Masukkan email` · `Masukkan password` |
| Email atau password salah | Tetap di login admin | `Email atau password salah` |
| Akun bukan admin | Tetap di login admin | `Email atau password salah` |
| Admin dinonaktifkan | Tetap di login admin | `Akun dinonaktifkan` |
| Sukses | Dashboard admin | — |

::: danger Jangan bocorkan siapa admin
Akun customer yang mencoba masuk ke portal admin mendapat pesan yang sama dengan password salah.
:::

## User Interface

| Halaman | Portal | Status desain | Isi |
|---|---|---|---|
| **Masuk** | Customer | <Status type="ada" /> | Form email + kata sandi, Lupa kata sandi, garis "atau", Masuk dengan Google, link Daftar |
| **Daftar** | Customer | <Status type="ada" /> | Nama lengkap, email, kata sandi, Buat akun, Daftar dengan Google, link Masuk |
| **Verifikasi email** | Customer | <Status type="belum" /> | Input kode 6 digit, Kirim ulang (hitung mundur 60 detik), ganti email |
| **Lupa password** | Customer | <Status type="belum" /> | 3 langkah: email → kode OTP → password baru + ulangi |
| **Profil** | Customer | <Status type="berubah" /> | Bagian Kata sandi: ubah; untuk akun Google-only jadi **Buat password** |
| **Login admin** | Admin | <Status type="ada" /> | Email, password, tombol Masuk |

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `users` | Baca | Cari user berdasarkan email |
| `users` | Tulis | Daftar, verifikasi email, simpan `google_id`, ubah password |
| `otps` | Tulis / Hapus | Kirim kode verifikasi atau lupa password / kode dipakai atau kedaluwarsa |
| `sessions` | Tulis | Masuk berhasil |
| `sessions` | Hapus | Keluar, atau ganti password |

::: details Field tabel `users`
| Field | Keterangan |
|---|---|
| id | PK |
| nama | Dari form atau Google, bisa diubah di profil |
| email | Unik |
| email_verified_at | Terisi setelah OTP benar atau masuk dengan Google |
| google_id | Terisi kalau pernah masuk dengan Google |
| avatar_url | Foto dari Google (opsional) |
| password | Hash; kosong untuk akun Google-only |
| role | customer / admin |
| status | belum_verifikasi / aktif / nonaktif |
| last_login_at | Waktu masuk terakhir |
:::

## Keputusan terbuka

- [ ] Batas salah password customer dan admin (usulan: 5x → tunggu 15 menit)
- [ ] Lama sesi login customer sebelum harus masuk ulang
- [ ] Admin pakai alamat sendiri (subdomain `admin.`) atau cukup `/admin/login`?

::: details Checklist handover
- [x] Diagram Google
- [ ] Diagram email (masuk, daftar, lupa password)
- [x] Kondisi → Hasil
- [x] Desain Masuk, Daftar
- [ ] Desain Verifikasi email, Lupa password
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

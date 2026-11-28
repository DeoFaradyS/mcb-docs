# Daftar <Badge type="warning" text="Review" />

<p class="lead">Customer membuat akun dengan nama, email, dan kata sandi, lalu memverifikasi email dengan kode OTP. Daftar lewat Google tidak perlu kode.</p>

<FeatureMeta :role="['Guest', 'Member']" figma="https://www.figma.com" />

## User Interface

<figure class="screen">
  <img src="/screens/daftar.png" alt="Daftar: nama lengkap, email, kata sandi, tombol Buat akun, Daftar dengan Google" />
  <figcaption><b>Daftar</b> · dari FigCraft, halaman Authentication</figcaption>
</figure>

## Activity diagram

<DrawioViewer src="/diagram/daftar-email.drawio" />

## State

### Daftar

| State | Kapan | Yang tampil |
|---|---|---|
| **Default** | Halaman dibuka | Form kosong, tombol **Buat akun** aktif |
| **Error field** | Isian kosong atau salah format | Border merah + pesan di bawah field: `Wajib diisi` · `Format email tidak valid` · `Minimal 8 karakter` |
| **Email terdaftar** | Email sudah dipakai akun lain | Pesan di bawah field email: `Email sudah terdaftar.` + link **Masuk** |
| **Loading** | Setelah klik **Buat akun** | Tombol berisi spinner, form tidak bisa diubah |
| **Gagal** | Server error / koneksi putus | Alert merah: `Gagal membuat akun. Coba lagi.` |
| **Sukses** | Akun tersimpan | Pindah ke **Verifikasi email** |

### Verifikasi email

<Status type="belum" />

| State | Kapan | Yang tampil |
|---|---|---|
| **Default** | Setelah daftar | `Kode dikirim ke nama@email.com`, 6 kotak kode, link **Kirim ulang (60 detik)**, link **Ganti email** |
| **Kode salah** | Kode tidak cocok | Kotak merah + `Kode salah. Sisa 4 percobaan.` |
| **Kedaluwarsa** | Lewat 10 menit | `Kode kedaluwarsa. Kirim ulang kode.` |
| **Terkunci** | Salah 5x | Kotak kode nonaktif + `Terlalu banyak percobaan. Kirim ulang kode.` |
| **Kirim ulang** | Hitung mundur selesai, link diklik | Toast `Kode baru dikirim`, hitung mundur mulai lagi |
| **Loading** | Kode lengkap 6 digit | Kotak kode nonaktif, spinner |
| **Sukses** | Kode benar | Masuk otomatis, ke halaman asal / Beranda |

::: info Catatan
- **Ganti email** kembali ke form Daftar dengan isian tetap.
- Layar ditutup sebelum verifikasi: akun tetap *belum verifikasi*. Saat masuk nanti, kode baru dikirim dan muncul **Verifikasi email** lagi.
- Daftar dengan Google tidak lewat verifikasi, alurnya sama dengan [Masuk dengan Google](/auth/#a-masuk-dengan-google).
:::

## Kode OTP

| Aturan | Nilai |
|---|---|
| Panjang | 6 digit angka |
| Berlaku | 10 menit |
| Kirim ulang | Setelah 60 detik |
| Salah kode | 5x → harus minta kode baru |
| Kode lama | Tidak berlaku lagi setelah kode baru dikirim |

## Keputusan terbuka

- [ ] Akun *belum verifikasi* yang tidak diverifikasi berapa lama dihapus otomatis? (usulan: 7 hari)

::: details Checklist handover
- [x] Activity diagram
- [x] State
- [x] Desain Daftar
- [ ] Desain Verifikasi email
- [ ] Link Figma
:::

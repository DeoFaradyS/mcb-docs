# Verifikasi email (OTP) <Badge type="warning" text="Review" />

User memasukkan kode 6 digit yang dikirim ke email.

<div class="meta">
  <span><b>Role</b>Guest (akun belum terverifikasi)</span>
  <span><b>Layar</b>OTP</span>
  <span><b>Desain</b><a href="https://www.figma.com" target="_blank">Figma ↗</a></span>
</div>

::: tip Layar dipakai ulang
Layar OTP yang sama dipakai juga di [Lupa password](./lupa-password).
:::

## Diagram

::: info Belum ada diagram
:::

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| Kode salah | Tetap di OTP | `Kode salah. Sisa X kesempatan.` |
| Salah 5x | Kode hangus | `Terlalu banyak percobaan. Kirim kode baru.` |
| Lewat 10 menit | Kode hangus | `Kode sudah kedaluwarsa. Kirim kode baru.` |
| Kirim ulang sebelum 60 detik | Tombol nonaktif + hitung mundur | `Kirim ulang dalam 0:45` |
| Sukses | Masuk → halaman asal / Beranda | `Email berhasil diverifikasi` |

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `otp_codes` | Baca / tulis | Cek kode, tambah jumlah salah, tandai terpakai |
| `users` | Tulis | Isi `email_verified_at` |
| `sessions` | Tulis | Login setelah sukses |

::: details Catatan
- 6 kotak angka, bisa paste sekaligus
- Kode baru membatalkan kode lama
- Link "Salah email?" kembali ke [Daftar](./daftar)
:::

::: details Checklist handover
- [ ] Diagram
- [x] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

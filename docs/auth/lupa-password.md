# Lupa password <Badge type="warning" text="Review" />

User mengatur ulang password lewat kode OTP di email.

<div class="meta">
  <span><b>Role</b>Guest</span>
  <span><b>Layar</b>Lupa password → OTP → Password baru</span>
  <span><b>Desain</b><a href="https://www.figma.com" target="_blank">Figma ↗</a></span>
</div>

## Alur singkat

1. Isi email
2. Isi kode [OTP](./otp)
3. Isi password baru + konfirmasi
4. Kembali ke halaman Masuk

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email format salah | Error di field | `Masukkan email yang valid` |
| Email diisi (terdaftar atau tidak) | Ke [OTP](./otp) | `Kalau email terdaftar, kode sudah dikirim` |
| OTP salah / kedaluwarsa | Sama seperti [OTP](./otp) | — |
| Password baru < 8 karakter | Error di field | `Password minimal 8 karakter` |
| Konfirmasi tidak sama | Error di field | `Konfirmasi password tidak sama` |
| Sukses | Ke Masuk, semua sesi lama keluar | `Password berhasil diubah. Silakan masuk.` |

::: danger Pesan setelah isi email selalu sama
Supaya orang lain tidak bisa mengecek email mana yang terdaftar.
:::

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `users` | Baca | Cari user berdasarkan email |
| `otp_codes` | Tulis | Kirim kode (tujuan: reset_password) |
| `users` | Tulis | Simpan password baru |
| `sessions` | Hapus | Keluarkan semua sesi lama |

::: details Catatan
- Akun Google bisa memakai flow ini untuk membuat password
- Akun nonaktif tetap tidak bisa masuk setelah ganti password
:::

::: details Checklist handover
- [ ] Diagram
- [x] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

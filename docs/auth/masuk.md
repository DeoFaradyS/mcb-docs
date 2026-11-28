# Masuk email <Badge type="warning" text="Review" />

User yang sudah punya akun masuk memakai email dan password.

<div class="meta">
  <span><b>Role</b>Guest</span>
  <span><b>Layar</b>Masuk</span>
  <span><b>Desain</b><a href="https://www.figma.com" target="_blank">Figma ↗</a></span>
  <span><b>Diagram</b><a href="/mcb-docs/diagram/auth-masuk.drawio" download>auth-masuk.drawio</a></span>
</div>

## Diagram

Activity diagram dengan 3 swimlane: **Pengguna**, **Sistem**, **Database**.

<DrawioViewer src="/diagram/auth-masuk.drawio" />

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email kosong / format salah | Error di field | `Masukkan email yang valid` |
| Password kosong | Error di field | `Masukkan password` |
| Email atau password salah | Tetap di Masuk | `Email atau password salah` |
| Email belum terverifikasi | Kirim OTP → [OTP](./otp) | `Verifikasi email dulu. Kode sudah dikirim.` |
| Akun nonaktif | Tetap di Masuk | `Akun dinonaktifkan. Hubungi support.` |
| Sukses | Halaman asal / Beranda | — |

::: tip Pesan salah dibuat sama
Pesan tidak membedakan email salah atau password salah, supaya orang lain tidak bisa menebak email mana yang terdaftar.
:::

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `users` | Baca | Cari user berdasarkan email |
| `otp_codes` | Tulis | Email belum terverifikasi |
| `sessions` | Tulis | Login sukses |

::: details Catatan
- Tombol diklik berkali-kali → hanya 1 request
- Sudah login lalu buka halaman Masuk → langsung ke Beranda
:::

::: details Checklist handover
- [x] Diagram
- [x] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

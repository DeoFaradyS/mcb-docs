# Masuk / daftar Google <Badge type="warning" text="Review" />

User masuk atau daftar dengan satu klik memakai akun Google.

<div class="meta">
  <span><b>Role</b>Guest</span>
  <span><b>Layar</b>Tombol Google di Masuk & Daftar</span>
  <span><b>Desain</b><a href="https://www.figma.com" target="_blank">Figma ↗</a></span>
</div>

## Diagram

::: info Belum ada diagram
:::

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email baru | Buat akun (terverifikasi) → masuk | — |
| Email sudah ada | Masuk ke akun yang sama | — |
| Batal di layar Google | Kembali ke Masuk | `Masuk dengan Google dibatalkan` |
| Gagal dari Google | Kembali ke Masuk | `Gagal masuk dengan Google. Coba lagi.` |
| Akun nonaktif | Kembali ke Masuk | `Akun dinonaktifkan. Hubungi support.` |

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `users` | Baca | Cari user berdasarkan email |
| `users` | Tulis | Buat akun baru / simpan `google_id` |
| `sessions` | Tulis | Login sukses |

::: details Catatan
- Email lama yang belum verifikasi otomatis jadi terverifikasi
- Tombol Google sama di halaman Masuk dan Daftar
:::

::: details Checklist handover
- [ ] Diagram
- [x] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

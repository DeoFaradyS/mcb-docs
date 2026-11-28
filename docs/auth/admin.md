# Login admin <Badge type="warning" text="Review" />

Admin masuk ke panel admin lewat halaman terpisah.

<div class="meta">
  <span><b>Role</b>Admin</span>
  <span><b>Layar</b>Login admin (<code>/admin/login</code>)</span>
  <span><b>Desain</b><a href="https://www.figma.com" target="_blank">Figma ↗</a></span>
</div>

## Diagram

::: info Belum ada diagram
:::

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| Email atau password salah | Tetap di login admin | `Email atau password salah` |
| Bukan akun admin | Tetap di login admin | `Email atau password salah` |
| Admin nonaktif | Tetap di login admin | `Akun dinonaktifkan` |
| Sukses | Dashboard admin | — |

::: danger Pesan untuk akun bukan admin sama dengan password salah
Supaya halaman ini tidak membocorkan siapa yang admin.
:::

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `users` | Baca | Cek email, password, role, status |
| `sessions` | Tulis | Login sukses |

::: details Catatan
- Tanpa daftar, tanpa Google
- Lupa password lewat admin lain (reset manual)
:::

::: details Checklist handover
- [ ] Diagram
- [x] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::

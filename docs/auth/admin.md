# Login admin <Badge type="warning" text="Review" />

<p class="lead">Admin masuk lewat portal terpisah dengan email dan kata sandi. Tanpa Google, daftar, atau lupa kata sandi. Akun admin dibuat langsung oleh dev.</p>

<FeatureMeta :role="['Admin']" ds="Preline" figma="https://www.figma.com" />

## User Interface

<figure class="screen">
  <img src="/screens/admin.png" alt="Login admin: email, kata sandi, tombol Masuk" />
  <figcaption><b>Login admin</b> · mcb-admin, halaman Login</figcaption>
</figure>

## Activity diagram

<DrawioViewer src="/diagram/login-admin.drawio" />

## State

<div class="states">
  <StateCard name="Default" when="Halaman dibuka" img="/screens/admin.png" />
  <StateCard name="Salah" when="Email / kata sandi salah" img="/screens/admin-salah.png" />
</div>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Belum masuk, buka halaman admin | Ke Login admin |
| Keluar | Ke Login admin |

## Edge case

| Kasus | Penanganan |
|---|---|
| Akun customer coba masuk | Pesan sama dengan kata sandi salah |
| Sudah masuk admin | Situs customer tetap belum masuk |

## Keputusan terbuka

- [ ] Batas salah kata sandi (usulan: 5x → tunggu 15 menit)
- [ ] Alamat admin: `/admin/login` atau subdomain `admin.`

::: info Ditunda
**Super admin** (tambah / nonaktifkan admin, reset kata sandi) belum dibuat. Untuk sementara akun admin dibuat dan di-reset oleh dev.
:::

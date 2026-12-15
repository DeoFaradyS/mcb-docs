# Masuk <Badge type="warning" text="Review" />

<p class="lead">Admin masuk lewat portal terpisah dengan email dan kata sandi. Tanpa Google, daftar, atau lupa kata sandi. Akun admin dibuat langsung oleh dev.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-akun.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Masuk" when="mcb-admin-akun · Login" img="/screens/admin.png" zoom />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/login-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/admin.png" zoom />
  <StateCard name="Salah" when="Email / kata sandi salah" img="/screens/admin-salah.png" zoom />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Belum masuk, buka halaman admin | Ke Masuk |
| Keluar | Ke Masuk |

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

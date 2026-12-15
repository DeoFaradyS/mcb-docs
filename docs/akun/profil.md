# Profil <Badge type="info" text="Draft" />

<p class="lead">Member mengubah data akun: foto, nama, nama tampilan, dan nomor WhatsApp. Email mengikuti akun Google.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Profil" when="mcb-customer · Profil" img="/screens/profil.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/profil.png" />
  <StateCard name="Error field" when="Isian tidak valid" />
  <StateCard name="Tersimpan" when="Toast sukses setelah simpan" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Profil | Ke Masuk, lalu kembali ke Profil |

## Edge case

| Kasus | Penanganan |
|---|---|
| Nama tampilan kosong | Pakai nama akun |
| Upload foto gagal | Foto lama tetap, tampil pesan error |

## Keputusan terbuka

- [ ] Nama tampilan dipakai di mana?
- [ ] Foto: dari Google saja atau bisa upload sendiri?

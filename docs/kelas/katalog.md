# Katalog kelas <Badge type="info" text="Draft" />

<p class="lead">Daftar kelas dengan pencarian, filter paket, dan urutan.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Kelas" when="mcb-customer · Kelas" img="/screens/kelas.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/kelas.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" />
  <StateCard name="Gagal muat" when="Server error" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik kartu kelas | Ke Detail modul |

## Edge case

| Kasus | Penanganan |
|---|---|
| Filter tanpa hasil | Tombol reset filter |

## Keputusan terbuka

- [ ] Urutan default katalog

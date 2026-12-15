# Artikel <Badge type="info" text="Draft" />

<p class="lead">Daftar artikel. Detail artikel belum ada desainnya dan memakai tampilan lama dulu.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Artikel" when="mcb-customer · Artikel" img="/screens/artikel.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/artikel.png" />
  <StateCard name="Detail artikel" when="Klik artikel" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik artikel | Ke Detail artikel |

## Edge case

| Kasus | Penanganan |
|---|---|
| Belum ada artikel | Tampilkan kosong |

## Keputusan terbuka

- [ ] Desain detail artikel

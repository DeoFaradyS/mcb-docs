# Beranda <Badge type="info" text="Draft" />

<p class="lead">Halaman depan: hero, produk, kelas, paket, FAQ, artikel, dan footer.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Beranda" when="mcb-customer · Beranda" img="/screens/beranda.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Desktop" when="Lebar 1440" img="/screens/beranda.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik produk / kelas / paket | Ke halaman masing-masing |

## Edge case

| Kasus | Penanganan |
|---|---|
| Gambar gagal dimuat | Pakai gambar cadangan |

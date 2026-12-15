# Detail modul <Badge type="info" text="Draft" />

<p class="lead">Isi modul: daftar materi, durasi, dan level. Materi preview bisa ditonton gratis, materi lain terbuka sesuai paket.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Detail modul" when="mcb-customer · Kelas" img="/screens/kelas-detail.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/kelas-detail.png" />
  <StateCard name="Materi terkunci" when="Belum punya paket yang sesuai" />
  <StateCard name="Player" when="Materi dibuka" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest klik materi terkunci | Ke Masuk |
| Member tanpa paket klik materi | Ke Paket & langganan |
| Langganan klik materi | Buka player |

## Edge case

| Kasus | Penanganan |
|---|---|
| Paket tidak mencakup modul ini | Tawarkan ganti paket |

## Keputusan terbuka

- [ ] Guest boleh menonton preview tanpa masuk?
- [ ] Desain player / halaman materi

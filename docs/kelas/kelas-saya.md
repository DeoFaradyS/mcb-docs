# Kelas saya <Badge type="info" text="Draft" />

<p class="lead">Modul yang sedang dipelajari beserta progresnya. Tombol Lanjutkan membuka materi terakhir.</p>

<FeatureMeta :role="['Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Kelas saya" when="mcb-customer · Kelas saya" img="/screens/kelas-saya.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Ada modul berjalan" img="/screens/kelas-saya.png" />
  <StateCard name="Kosong" when="Belum mulai belajar" />
  <StateCard name="Paket habis" when="Langganan berakhir" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Kelas saya | Ke Masuk |
| Member tanpa paket | Ke Paket & langganan |

## Edge case

| Kasus | Penanganan |
|---|---|
| Paket berakhir | Progres tetap tersimpan, materi terkunci |

## Keputusan terbuka

- [ ] Progres dihitung dari materi yang selesai ditonton?

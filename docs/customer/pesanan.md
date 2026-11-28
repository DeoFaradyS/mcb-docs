# Pesanan <Badge type="info" text="Draft" />

<p class="lead">Riwayat pesanan produk fisik dan detailnya, termasuk status dan tracking pengiriman.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Pesanan" when="mcb-new · Pesanan" img="/screens/pesanan.png" />
  <StateCard name="Detail pesanan" when="mcb-new · Pesanan" img="/screens/pesanan-detail.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Daftar" when="Ada pesanan" img="/screens/pesanan.png" />
  <StateCard name="Detail" when="Klik pesanan" img="/screens/pesanan-detail.png" />
  <StateCard name="Kosong" when="Belum pernah pesan" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Pesanan | Ke Masuk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Pesanan belum dibayar | Tombol bayar ulang |

## Keputusan terbuka

- [ ] Data tracking diambil dari mana

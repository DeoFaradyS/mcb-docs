# Pembayaran <Badge type="info" text="Draft" />

<p class="lead">Isi alamat, pilih kurir dan pembayaran, pakai promo, lalu bayar. Total selalu dihitung server.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Pembayaran" when="mcb-new · Checkout" img="/screens/checkout.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/checkout.png" />
  <StateCard name="Sukses" when="Pembayaran berhasil" />
  <StateCard name="Menunggu" when="Pembayaran pending" />
  <StateCard name="Gagal" when="Pembayaran gagal" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Keranjang kosong, buka Pembayaran | Ke Keranjang |
| Bayar berhasil | Ke Detail pesanan |

## Edge case

| Kasus | Penanganan |
|---|---|
| Promo tidak berlaku | Pesan di field promo, total tidak berubah |

## Keputusan terbuka

- [ ] Kurir yang dipakai
- [ ] Metode pembayaran
- [ ] Batas waktu bayar

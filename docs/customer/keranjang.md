# Keranjang <Badge type="info" text="Draft" />

<p class="lead">Daftar produk yang akan dibeli: ubah jumlah, hapus, lalu lanjut ke pembayaran.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Keranjang" when="mcb-new · Keranjang" img="/screens/keranjang.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Ada produk" img="/screens/keranjang.png" />
  <StateCard name="Kosong" when="Belum ada produk" />
  <StateCard name="Stok berubah" when="Stok / harga berubah" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Lanjut bayar | Ke Pembayaran |

## Edge case

| Kasus | Penanganan |
|---|---|
| Produk dihapus / harga berubah | Tandai di item, total dihitung ulang server |

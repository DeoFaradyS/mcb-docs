# Produk <Badge type="info" text="Draft" />

<p class="lead">Katalog produk fisik dengan cari, filter, dan urutan, plus detail produk: galeri, varian, stok, dan ulasan.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Katalog produk" when="mcb-new · Produk" img="/screens/produk.png" />
  <StateCard name="Detail produk" when="mcb-new · Produk" img="/screens/produk-detail.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Katalog" when="Halaman dibuka" img="/screens/produk.png" />
  <StateCard name="Detail" when="Klik produk" img="/screens/produk-detail.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" />
  <StateCard name="Stok habis" when="Varian tidak tersedia" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest klik Tambah ke keranjang | Ke Masuk, lalu kembali ke produk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Varian habis | Tombol beli nonaktif |

## Keputusan terbuka

- [ ] Keranjang guest disimpan atau langsung minta masuk?

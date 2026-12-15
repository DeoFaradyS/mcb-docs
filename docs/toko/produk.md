# Produk <Badge type="info" text="Draft" />

<p class="lead">Katalog produk fisik dengan cari, filter, dan urutan, plus detail produk: galeri, varian, stok, deskripsi, dan ulasan.</p>

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Katalog produk" when="mcb-customer · Produk" img="/screens/produk.png" />
  <StateCard name="Detail produk" when="mcb-customer · Produk" img="/screens/produk-detail.png" />
</StateGrid>

## Katalog: cari, filter, urutan

| Bagian | Aturan |
|---|---|
| Cari | Nama produk, hasil muncul di grid yang sama |
| Kategori | Checkbox, boleh pilih lebih dari satu. **Semua kategori** aktif kalau tidak ada yang dipilih |
| Harga | Isi Min / Maks lalu klik **Terapkan** (ikut Shopee) |
| Reset filter | Menghapus kategori, harga, dan kata kunci |
| Urutkan | Terbaru (default), Harga terendah, Harga tertinggi |
| Jumlah | "Menampilkan X dari Y produk" |
| Produk habis | Tetap tampil dengan badge **Habis** dan kartu pudar, masih bisa dibuka |

::: info Tanpa urutan Terlaris
Opsi Terlaris tidak dipakai dulu karena butuh data jumlah terjual.
:::

::: info Tanpa tabel spesifikasi
Detail produk tidak punya tabel spesifikasi, karena admin tidak punya isian itu. Info seperti bahan dan ukuran ditulis di **Deskripsi**, isi paket jadi **variasi**, dan berat sudah diisi admin.
:::

## Ulasan

| Aturan | Isi |
|---|---|
| Tampil awal | 5 ulasan terbaru |
| Tombol **Muat 5 ulasan lagi** | Menambah 5 ulasan berikutnya di bawahnya, tetap di halaman yang sama (tanpa pindah halaman) |
| Semua ulasan sudah tampil | Tombol hilang |
| Belum ada ulasan | Bagian ulasan diganti teks "Belum ada ulasan" |
| Sumber ulasan | Dari pembeli lewat [Beri ulasan](/toko/pesanan#beri-ulasan) di pesanan Selesai |

## Activity diagram

<DrawioViewer src="/diagram/produk-customer.drawio" />

## State

<StateGrid>
  <StateCard name="Katalog" when="Halaman dibuka (contoh kartu Habis)" img="/screens/produk.png" />
  <StateCard name="Detail" when="Klik produk" img="/screens/produk-detail.png" />
  <StateCard name="Filter & urutkan" when="Pilih kategori, harga, atau urutan" img="/screens/produk-filter.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" img="/screens/produk-kosong.png" />
  <StateCard name="Ditambahkan ke keranjang" when="Klik Tambah ke keranjang (sudah masuk)" img="/screens/produk-ditambahkan.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest klik Tambah ke keranjang / Beli sekarang | [Modal masuk](/akun/masuk) terbuka, setelah masuk aksi dilanjutkan |
| Member klik Tambah ke keranjang | Tetap di detail produk, toast "Produk ditambahkan ke keranjang" + link **Lihat keranjang**, badge keranjang bertambah |
| Member klik Beli sekarang | Langsung ke [Checkout](/toko/checkout) dengan produk itu |

## Edge case

| Kasus | Penanganan |
|---|---|
| Varian habis | Tombol beli nonaktif |
| Semua varian habis | Badge Habis di kartu katalog |

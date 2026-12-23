# Produk

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Katalog produk fisik dengan cari, filter, dan urutan, plus detail produk: galeri, varian, stok, deskripsi, dan ulasan.</p>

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
| Harga di kartu | Variasi beda harga: **Mulai Rp…** (harga terendah) |
| Status off di admin | Produk tidak tampil di toko |
| Pilihan warna | Tampil dengan bulatan warna di detail produk |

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

## Toko libur

Muncul saat admin menyalakan **Mode libur** di [Pengaturan toko](/toko/admin-pengaturan-toko#mode-libur).

| Bagian | Aturan |
|---|---|
| Banner libur | Bar kuning (#F0B100) di atas navbar, teks gelap, tanpa tombol tutup |
| Isi banner | Teks **Pesan untuk pembeli** dari admin. Kalau kosong: "Toko sedang libur" |
| Muncul di | Daftar produk, Detail produk, Keranjang. **Tidak** di Beranda, Kelas, Langganan, Artikel |
| Katalog | Produk tetap tampil dan bisa dibuka |
| Detail produk | Tombol **Tambah ke keranjang** dan **Beli sekarang** nonaktif. Info di bawah tombol: "Toko sedang libur. Produk bisa dibeli lagi setelah toko buka." |
| Hilang | Otomatis saat admin mematikan mode libur |

## Activity diagram

<DrawioViewer src="/diagram/produk-customer.drawio" />

## State

<StateGrid>
  <StateCard name="Katalog" when="Halaman dibuka (contoh kartu Habis)" img="/screens/produk.png" />
  <StateCard name="Detail" when="Klik produk" img="/screens/produk-detail.png" />
  <StateCard name="Filter & urutkan" when="Pilih kategori, harga, atau urutan" img="/screens/produk-filter.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" img="/screens/produk-kosong.png" />
  <StateCard name="Ditambahkan ke keranjang" when="Klik Tambah ke keranjang (sudah masuk)" img="/screens/produk-ditambahkan.png" />
  <StateCard name="Daftar saat toko libur" when="Mode libur aktif" img="/screens/produk-libur.png" />
  <StateCard name="Detail saat toko libur" when="Mode libur aktif, tombol beli nonaktif" img="/screens/produk-detail-libur.png" />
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
| Toko libur, produk sudah ada di keranjang | Tetap di keranjang, checkout ditutup sampai toko buka |

# Keranjang

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Daftar produk yang akan dibeli. Member memilih produk, mengubah jumlah, atau menghapus, lalu lanjut ke Checkout.</p>

Kode voucher dan ongkir tidak ada di sini, baru muncul di [Checkout](/toko/checkout).

## User Interface

<StateGrid>
  <StateCard name="Keranjang" when="mcb-customer · Keranjang & checkout" img="/screens/keranjang.png" />
</StateGrid>

## Daftar produk

| Bagian | Aturan |
|---|---|
| Tiap produk | Checkbox, foto, nama, variasi, harga satuan, jumlah, ikon hapus |
| Checkbox | Hanya produk yang dicentang yang dihitung dan dibawa ke Checkout |
| Pilih semua (N) | Mencentang semua produk yang tersedia. N = jumlah produk yang tersedia |
| Jumlah | Minimal 1, maksimal sesuai stok. Jumlah = stok: tombol + nonaktif, muncul "Sisa N" di samping variasi |
| Ganti variasi | Tidak bisa di sini. Hapus, lalu tambah lagi dari halaman produk |
| Tidak tersedia (N) | Grup di bawah daftar untuk produk yang stoknya habis atau dinonaktifkan admin. Tidak bisa dicentang, hanya bisa dihapus |
| Mungkin kamu suka | 4 produk lain dari kategori yang sama |

### Hapus produk

| Tombol | Yang dihapus |
|---|---|
| Ikon sampah | Produk itu saja |
| **Hapus** di baris Pilih semua | Semua produk yang dicentang. Tidak ada yang dicentang: tombol nonaktif |

Produk langsung terhapus tanpa konfirmasi. Muncul toast "Produk dihapus" dengan tombol **Urungkan** untuk mengembalikannya.

## Ringkasan belanja

| Baris | Isi |
|---|---|
| Total harga (N barang) | Harga satuan × jumlah, dijumlahkan dari semua produk yang dicentang |
| Total belanja | Sama dengan Total harga, karena diskon dan ongkir dihitung di Checkout |
| Tombol Checkout (N) | N = jumlah barang yang dicentang |

Tombol Checkout nonaktif kalau tidak ada produk yang dicentang atau toko sedang libur.

## Toko libur

Muncul saat admin menyalakan [Mode libur](/toko/admin-pengaturan-toko#mode-libur).

| Bagian | Aturan |
|---|---|
| Banner | Bar kuning di atas navbar, sama dengan [halaman Produk](/toko/produk#toko-libur) |
| Produk di keranjang | Tetap tersimpan, jumlah tetap bisa diubah dan produk bisa dihapus |
| Tombol Checkout | Nonaktif. Di bawahnya: "Toko sedang libur. Checkout bisa dilakukan lagi setelah toko buka." |

## Activity diagram

Alur buka keranjang, ubah isi, sampai Checkout.

<DrawioViewer src="/diagram/keranjang-customer.drawio" />

## State

Nomor sama dengan section di file FigCraft.

<StateGrid>
  <StateCard name="1.1 Keranjang" when="Klik ikon keranjang" img="/screens/keranjang.png" />
  <StateCard name="1.2 Sebagian dipilih & tidak tersedia" when="Produk habis / dinonaktifkan admin" img="/screens/keranjang-stok.png" />
  <StateCard name="1.3 Kosong" when="Belum ada produk" img="/screens/keranjang-kosong.png" />
  <StateCard name="1.4 Tidak ada yang dicentang" when="Semua centang dilepas" img="/screens/keranjang-tidak-dicentang.png" />
  <StateCard name="1.5 Produk dihapus" when="Klik Hapus / ikon sampah" img="/screens/keranjang-dihapus.png" />
  <StateCard name="1.6 Toko libur" when="Mode libur aktif" img="/screens/keranjang-libur.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest klik ikon keranjang | [Modal masuk](/akun/masuk) terbuka, setelah masuk ke Keranjang |
| Klik Checkout | Ke [Checkout](/toko/checkout) dengan produk yang dicentang |
| Klik Lihat produk (1.3) | Ke daftar [Produk](/toko/produk) |
| Klik foto / nama produk | Ke detail produk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Harga berubah | Harga dan total memakai harga terbaru |
| Stok jadi lebih sedikit dari jumlah | Jumlah turun ke sisa stok, muncul "Sisa N" |
| Stok habis atau produk dinonaktifkan | Pindah ke Tidak tersedia, centang dilepas |
| Produk dan variasi yang sama ditambah lagi | Jumlah bertambah, tidak jadi baris baru |
| Semua produk dihapus | Tampil state 1.3 Kosong, toast Urungkan tetap muncul |

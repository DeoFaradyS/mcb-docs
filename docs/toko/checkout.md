# Checkout

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Member mengisi alamat, memilih kurir, memasang voucher, lalu bayar lewat popup Midtrans. Total selalu dihitung server.</p>

## User Interface

<StateGrid>
  <StateCard name="Checkout" when="mcb-customer · Keranjang & checkout" img="/screens/checkout.png" />
</StateGrid>

## Pesanan

| Bagian | Aturan |
|---|---|
| Isi | Produk yang dicentang di [Keranjang](/toko/keranjang), atau 1 produk dari tombol **Beli sekarang** di detail produk |
| Tiap produk | Foto, nama, variasi · jumlah (mis. "Hitam · x1"), harga × jumlah |
| Ubah jumlah / hapus | Tidak bisa di sini, kembali ke Keranjang |

## Ringkasan belanja

| Baris | Isi |
|---|---|
| Total harga | Jumlah harga produk sebelum diskon |
| Diskon voucher (KODE) | Potongan voucher, warna hijau. Tampil kalau ada voucher terpakai |
| Ongkos kirim | Dari kurir yang dipilih. Belum ada alamat = — |
| Kode promo | Kolom kode + tombol **Pakai**. Voucher terpasang: tombol jadi **Lepas** |
| Total tagihan | Total harga − diskon voucher + ongkos kirim |

Tidak ada biaya layanan.

## Voucher

Voucher berupa kode yang diketik member.

| Aturan | Isi |
|---|---|
| Jumlah | 1 voucher per transaksi. Kode baru mengganti kode lama |
| Potongan | Sekali per transaksi, **bukan** per produk |
| Diskon persen | Ada maksimal potongan, diatur admin |
| Ongkos kirim | Tidak ikut dipotong |
| Berhasil | Toast "Voucher berhasil dipakai", baris Diskon voucher tampil |
| Gagal | Kolom merah + [pesan error](#pesan-error). Kode tetap di kolom, total tidak berubah, member tetap bisa bayar |

### Semua produk dan produk tertentu

| | Semua produk | Produk tertentu |
|---|---|---|
| Diskon dan minimal belanja dihitung dari | Semua produk di pesanan | Produk yang cocok saja |
| Tampilan di Pesanan | Harga biasa | Produk yang cocok: badge **Voucher**, harga lama dicoret, harga baru di bawahnya |
| Tidak ada produk yang cocok | - | Kode ditolak |

::: warning Diskon dihitung sekali
Harga coret hanya penanda produk mana yang kena voucher. Total harga di ringkasan tetap harga asli, lalu dikurangi baris Diskon voucher.
:::

**Contoh:** Total harga Rp 151.000, ongkir Rp 12.000.

| Voucher | Dihitung dari | Diskon | Total tagihan |
|---|---|---|---|
| MCBHEMAT, 10% semua produk | Rp 151.000 | −Rp 15.100 | Rp 147.900 |
| KYNHEMAT, 10% Sarung Jempol KYN Pro | Rp 56.000 | −Rp 5.600 | Rp 157.400 |
| Potongan Rp 5.000 semua produk | Rp 151.000 | −Rp 5.000 | Rp 158.000 |

## Alamat

Alamat hanya diatur di Checkout, tidak ada di halaman Profil.

| Kondisi | Hasil |
|---|---|
| Belum punya alamat | Modal **Tambah alamat** langsung terbuka. Ongkir belum tampil, tombol Bayar sekarang nonaktif |
| Klik **Ganti alamat** | Modal **Pilih alamat**: daftar alamat, Ubah, Tambah alamat baru. Alamat utama diberi badge **Utama** |
| Klik **Ubah** | Modal **Ubah alamat**, isian sudah terisi. Tombol: Hapus alamat, Batal, Simpan perubahan |
| Alamat diganti atau diubah | Kurir dan ongkir dihitung ulang |

### Isian alamat

Isian wajib ditandai bintang merah **\***.

| Isian | Wajib? | Aturan |
|---|---|---|
| Nama penerima | Ya | Terisi dari [Profil](/akun/profil#isian), boleh diubah |
| Nomor telepon | Ya | Terisi dari Profil kalau ada, boleh diubah. [Format sama dengan Profil](/akun/profil#format-nomor-telepon) |
| Provinsi | Ya | Dropdown, bisa diketik untuk mencari |
| Kota / kabupaten | Ya | Dropdown, bisa diketik. Aktif setelah Provinsi dipilih |
| Kecamatan | Ya | Dropdown, bisa diketik. Aktif setelah Kota / kabupaten dipilih |
| Kode pos | Ya | 5 angka |
| Alamat lengkap | Ya | Nama jalan, gedung, nomor rumah |
| Jadikan alamat utama | Tidak | Checkbox. Alamat pertama otomatis jadi alamat utama |

Provinsi diganti: Kota / kabupaten dan Kecamatan dikosongkan. Kota / kabupaten diganti: Kecamatan dikosongkan.

### Hapus alamat

Tombol **Hapus alamat** ada di modal Ubah alamat, lalu muncul konfirmasi.

| Yang dihapus | Hasil |
|---|---|
| Alamat biasa | Hilang dari daftar Pilih alamat |
| Alamat utama | Alamat lain yang terakhir dipakai jadi alamat utama |
| Alamat yang sedang dipilih | Pilihan pindah ke alamat utama, ongkir dihitung ulang |
| Alamat terakhir | Kembali ke state 2.2 Belum ada alamat |

Pesanan yang sudah dibuat tidak berubah, karena alamatnya disimpan di pesanan.

## Kurir

Hanya kurir yang dicentang admin di [Pengaturan toko](/toko/admin-pengaturan-toko). Layanan dan ongkir dari RajaOngkir / Komerce, sesuai alamat dan berat. Lama kirim (`etd`) ikut disimpan di pesanan untuk [Estimasi tiba](/toko/pesanan#detail-pesanan).

## Pembayaran

| Langkah | Hasil |
|---|---|
| Klik **Bayar sekarang** | Pesanan dibuat (status Belum bayar), popup Midtrans terbuka. Metode pembayaran dipilih di sana |
| Pembayaran berhasil | Pesanan jadi Dikemas, produk dihapus dari Keranjang |
| Popup ditutup sebelum bayar | Pesanan tetap Belum bayar, bisa dibayar lagi dari Detail pesanan |
| Lewat 24 jam belum dibayar | Pesanan dibatalkan otomatis, stok kembali |

::: warning Layar Midtrans
Popup di desain hanya ilustrasi. Tampilan aslinya milik Midtrans, tidak dibuat dev.
:::

## Activity diagram

Alur alamat, kurir, voucher, sampai bayar.

<DrawioViewer src="/diagram/checkout-customer.drawio" />

## State

Nomor sama dengan section di file FigCraft.

<StateGrid>
  <StateCard name="2.1 Checkout" when="Klik Checkout di Keranjang" img="/screens/checkout.png" />
  <StateCard name="2.2 Belum ada alamat" when="Checkout pertama kali" img="/screens/checkout-tanpa-alamat.png" />
  <StateCard name="2.3 Pilih alamat" when="Klik Ganti alamat" img="/screens/checkout-pilih-alamat.png" />
  <StateCard name="2.4 Bayar" when="Klik Bayar sekarang (ilustrasi Midtrans)" img="/screens/checkout-bayar.png" />
  <StateCard name="2.5 Pilih provinsi" when="Ketik di dropdown Provinsi" img="/screens/checkout-pilih-provinsi.png" />
  <StateCard name="2.6 Voucher produk tertentu" when="Kode hanya berlaku untuk 1 produk" img="/screens/checkout-voucher-produk.png" />
  <StateCard name="2.7 Kode ditolak" when="Klik Pakai, kode tidak bisa dipakai" img="/screens/checkout-kode-ditolak.png" />
  <StateCard name="2.8 Ubah alamat" when="Klik Ubah di Pilih alamat" img="/screens/checkout-ubah-alamat.png" />
  <StateCard name="2.9 Hapus alamat" when="Klik Hapus alamat di Ubah alamat" img="/screens/checkout-hapus-alamat.png" />
  <StateCard name="Pembayaran berhasil" when="Pembayaran terkonfirmasi" img="/screens/checkout-berhasil.png" />
</StateGrid>

2.5 berlaku juga untuk Kota / kabupaten dan Kecamatan.

## Pesan error

Isian salah diberi garis merah dan pesan merah di bawahnya.

| Isian | Kasus | Pesan |
|---|---|---|
| Kode promo | Kosong | Masukkan kode dulu. |
| Kode promo | Kode salah / tidak ada | Kode tidak ditemukan. |
| Kode promo | Lewat masa berlaku | Kode sudah kedaluwarsa. |
| Kode promo | Kuota habis | Kuota kode sudah habis. |
| Kode promo | Sudah pernah dipakai member ini | Kode ini sudah pernah kamu pakai. |
| Kode promo | Kurang dari minimal belanja | Minimal belanja Rp 100.000 untuk kode ini. |
| Kode promo | Tidak ada produk yang cocok | Kode ini hanya untuk Topi MCB. |
| Alamat | Isian wajib kosong | [Nama isian] wajib diisi. |
| Nomor telepon | Format salah | Isi 9–12 angka setelah +62, diawali 8. |
| Kode pos | Bukan 5 angka | Kode pos harus 5 angka. |

Nominal dan nama produk di pesan mengikuti data voucher.

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Buka Checkout tanpa produk yang dicentang, atau toko sedang libur | Ke Keranjang |
| Simpan alamat / Simpan perubahan | Tetap di Checkout, toast "Alamat disimpan" |
| Konfirmasi Hapus alamat | Kembali ke modal Pilih alamat, toast "Alamat dihapus" |
| Klik Batal di Ubah / Hapus alamat | Kembali ke modal sebelumnya, tidak ada yang berubah |
| Pembayaran berhasil | Ke Detail pesanan Dikemas, toast "Pembayaran berhasil" |
| Popup Midtrans ditutup | Ke Detail pesanan Belum bayar |

## Edge case

| Kasus | Penanganan |
|---|---|
| Voucher tidak berlaku lagi saat klik Bayar sekarang | Voucher dilepas, toast merah, total dihitung ulang. Pesanan belum dibuat |
| Potongan lebih besar dari harga produk | Potongan maksimal sebesar harga produk, ongkir tetap dibayar |
| Tidak ada kurir untuk alamat ini | Pesan "Kurir tidak tersedia untuk alamat ini", tombol Bayar sekarang nonaktif |
| Stok habis saat klik Bayar sekarang | Toast error, kembali ke Keranjang |
| Klik Bayar sekarang dua kali | Hanya 1 pesanan dibuat |

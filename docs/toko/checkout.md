# Checkout <Badge type="info" text="Draft" />

<p class="lead">Isi alamat, pilih kurir dan metode pembayaran, lalu bayar. Voucher dari Keranjang ikut terbawa dan masih bisa diganti. Total selalu dihitung server.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Checkout" when="mcb-customer · Keranjang & checkout" img="/screens/checkout.png" />
</StateGrid>

## Ringkasan belanja

| Baris | Isi |
|---|---|
| Total harga | Jumlah harga produk yang dipilih di Keranjang |
| Diskon | Tampil kalau ada voucher terpakai |
| Kode promo | Kolom yang sama dengan di Keranjang. Voucher yang sudah dipasang di Keranjang langsung terisi, bisa dilepas atau diganti di sini |
| Ongkos kirim | Dari kurir yang dipilih, tampil "—" kalau alamat belum ada |
| Total tagihan | Total harga − diskon + ongkir |

::: info Tanpa biaya layanan
Tidak ada biaya layanan. Total tagihan hanya harga produk, diskon, dan ongkir.
:::

::: info Voucher bisa di Keranjang atau Checkout
Satu transaksi tetap **1 voucher**. Keranjang dan Checkout memakai voucher yang sama (tersinkron), bukan dua voucher terpisah. Dipasang di Keranjang, Checkout sudah terisi. Dilepas atau diganti di Checkout, kembali ke Keranjang ikut berubah. Aturan voucher sama dengan [Keranjang](/toko/keranjang#voucher).
:::

## Alamat

| Kondisi | Hasil |
|---|---|
| Belum punya alamat | Form **Tambah alamat** langsung muncul, ongkir belum tampil, tombol Bayar nonaktif |
| Klik **Ganti alamat** | Modal **Pilih alamat**: daftar alamat tersimpan, tombol Ubah, Tambah alamat baru |
| Field form | Nama penerima, Nomor HP, Kecamatan / kode pos (cari, provinsi & kota terisi otomatis), Alamat lengkap, checkbox Jadikan alamat utama |
| Alamat diganti | Ongkir dan pilihan kurir dihitung ulang |

## Kurir

Hanya kurir yang dicentang admin di [Pengaturan toko](/toko/admin-pengaturan-toko). Layanan dan ongkir dari RajaOngkir / Komerce sesuai alamat tujuan dan berat.

## Pembayaran

| Langkah | Hasil |
|---|---|
| Klik **Bayar sekarang** | Pesanan dibuat (status Belum bayar), popup Midtrans terbuka |
| Bayar di popup | Ke Detail pesanan **Dikemas** dengan toast "Pembayaran berhasil" |
| Popup ditutup sebelum bayar | Ke Detail pesanan **Belum bayar**, bisa klik Bayar sekarang lagi |
| Lewat 24 jam belum bayar | Pesanan dibatalkan otomatis |

::: warning Layar Midtrans
Popup pembayaran di desain cuma ilustrasi. Tampilan aslinya milik Midtrans, tidak dibuat dev.
:::

## Activity diagram

<DrawioViewer src="/diagram/checkout-customer.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Klik Checkout di Keranjang" img="/screens/checkout.png" />
  <StateCard name="Belum ada alamat" when="Checkout pertama kali" img="/screens/checkout-tanpa-alamat.png" />
  <StateCard name="Pilih alamat" when="Klik Ganti alamat" img="/screens/checkout-pilih-alamat.png" />
  <StateCard name="Bayar" when="Klik Bayar sekarang (ilustrasi Midtrans)" img="/screens/checkout-bayar.png" />
  <StateCard name="Pembayaran berhasil" when="Pembayaran terkonfirmasi" img="/screens/checkout-berhasil.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Keranjang kosong / belum ada produk dipilih, buka Checkout | Ke Keranjang |
| Bayar berhasil | Ke Detail pesanan Dikemas |
| Popup ditutup | Ke Detail pesanan Belum bayar |

## Edge case

| Kasus | Penanganan |
|---|---|
| Voucher jadi tidak berlaku (mis. stok berubah) | Voucher dilepas, toast merah, total dihitung ulang |
| Tidak ada kurir yang melayani alamat | Pesan "Kurir tidak tersedia untuk alamat ini", tombol Bayar nonaktif, minta ganti alamat |
| Stok habis saat klik Bayar | Toast error, kembali ke Keranjang |
| Klik Bayar dua kali | Hanya satu pesanan dibuat |

## Keputusan terbuka

- [x] Kurir: yang dicentang admin di [Pengaturan toko](/toko/admin-pengaturan-toko), ongkir dari RajaOngkir
- [x] Batas waktu bayar: 24 jam (aturan tetap sistem), lewat itu dibatalkan otomatis
- [x] Biaya layanan: tidak ada
- [x] Payment gateway: Midtrans (sementara)
- [ ] Kalau pakai Midtrans Snap, metode pembayaran bisa dipilih di popup Midtrans dan bagian **Metode pembayaran** di Checkout bisa dihapus. Cek dengan dev

# Voucher & kode

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Halaman akun untuk melihat dan memakai voucher hadiah dari pembelian produk, serta menukar kode dari giveaway atau event. Dulu bernama Redeem kode.</p>

## Voucher saya

| Bagian | Perilaku |
|---|---|
| Daftar voucher | Voucher hadiah milik akun ini yang belum dipakai dan belum kedaluwarsa. Tiap kartu: jenis (PRO / 10%), nama, berlaku sampai, asal pesanan |
| **Aktifkan** | Untuk voucher **gratis paket**. Buka konfirmasi berisi masa aktif sekarang dan sesudahnya, lalu paket langsung aktif tanpa bayar |
| **Pakai** | Untuk voucher **diskon paket**. Ke halaman Langganan, voucher terpasang otomatis saat bayar paket |
| Tidak bisa dipindah | Voucher hadiah tidak punya kode dan hanya bisa dipakai akun ini |
| Riwayat | Voucher yang sudah dipakai dan kode yang sudah ditukar |

Aturan voucher hadiah lengkap ada di [Voucher (admin)](/promo/admin-voucher#voucher-hadiah).

## User Interface

<StateGrid>
  <StateCard name="Voucher & kode" when="mcb-customer · Voucher & kode" img="/screens/voucher-saya.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/voucher-hadiah.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Ada voucher hadiah" img="/screens/voucher-saya.png" />
  <StateCard name="Aktifkan voucher gratis" when="Klik Aktifkan" img="/screens/voucher-aktifkan.png" />
  <StateCard name="Berhasil diaktifkan" when="Klik Aktifkan sekarang" img="/screens/voucher-berhasil.png" />
  <StateCard name="Kode salah" when="Kode tidak ditemukan" />
  <StateCard name="Tidak berlaku" when="Sudah dipakai / kedaluwarsa" />
</StateGrid>

## Asal voucher hadiah

| Tempat | Tampilan |
|---|---|
| [Detail produk](/toko/produk) | Label **BONUS** "Dapat voucher Gratis Paket Pro 1 bulan" di bawah harga |
| [Detail pesanan Selesai](/toko/pesanan) | Kartu "Kamu dapat voucher ..." dengan tombol Lihat voucher |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Voucher & kode | Ke Masuk |
| Aktifkan sekarang | Tetap di halaman, toast "Paket Pro aktif", voucher pindah ke Riwayat |
| Pakai (diskon) | Ke halaman Langganan |
| Lihat voucher (dari pesanan) | Ke Voucher & kode |

## Edge case

| Kasus | Penanganan |
|---|---|
| Aktifkan voucher gratis saat masih langganan paket yang sama | Masa aktif ditambah |
| Voucher kedaluwarsa | Hilang dari Voucher saya, tercatat di Riwayat sebagai Kedaluwarsa |
| Kode paket saat masih langganan | Belum ditentukan |

## Keputusan terbuka

- [ ] Aktifkan voucher gratis paket berbeda (misal punya Elite, dapat Pro gratis): tambah masa, ganti paket, atau ditolak?
- [ ] Kode paket saat masih langganan: tambah masa atau ganti paket?

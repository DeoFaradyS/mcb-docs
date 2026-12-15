# Keranjang <Badge type="info" text="Draft" />

<p class="lead">Daftar produk yang akan dibeli: pilih produk, ubah jumlah, hapus, pakai voucher, lalu lanjut ke Checkout.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Keranjang" when="mcb-customer · Keranjang & checkout" img="/screens/keranjang.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Ada produk, semua dicentang" img="/screens/keranjang.png" />
  <StateCard name="Sebagian dipilih & tidak tersedia" when="Checkbox dilepas, stok mentok, stok habis" img="/screens/keranjang-stok.png" />
  <StateCard name="Voucher terpakai" when="Isi kode lalu klik Pakai" img="/screens/keranjang-promo.png" />
  <StateCard name="Konfirmasi hapus" when="Klik Hapus / ikon sampah" img="/screens/keranjang-hapus.png" />
  <StateCard name="Kosong" when="Belum ada produk" img="/screens/keranjang-kosong.png" />
</StateGrid>

## Aturan

| Aturan | Isi |
|---|---|
| Pilih produk | Checkbox per produk + **Pilih semua**. Hanya produk yang dicentang yang dihitung dan dibawa ke Checkout. Tidak ada yang dicentang: total Rp 0, Checkout nonaktif |
| Jumlah | Minimal 1, maksimal sesuai stok. Saat jumlah = stok, tombol + nonaktif dan muncul "Sisa N" |
| Tidak tersedia | Stok habis atau produk dinonaktifkan admin: pindah ke grup **Tidak tersedia**, tidak bisa dicentang, hanya bisa dihapus |
| Hapus | Selalu lewat konfirmasi |
| Ongkir | Tidak ditampilkan di keranjang, baru dihitung di Checkout |
| Mungkin kamu suka | Produk lain dari kategori yang sama |
| Ganti variasi | Tidak ada di MVP. Hapus lalu tambah lagi dari halaman produk |

## Voucher

| Aturan | Isi |
|---|---|
| Jumlah voucher | **1 voucher per transaksi**. Memasukkan kode baru mengganti kode lama |
| Tempat | Bisa dipasang di Keranjang atau [Checkout](/toko/checkout). Voucher-nya sama, tersinkron di dua tempat |
| Voucher untuk produk tertentu | Diskon dihitung hanya dari produk yang cocok. Produk lain tetap harga normal |
| Minimal belanja | Dihitung dari produk yang cocok saja |
| Diskon persen | Ada batas maksimal potongan (diatur admin) |
| Berhasil | Toast hijau "Voucher … berhasil dipakai", baris Diskon tampil di ringkasan, tombol jadi **Lepas** |
| Gagal | Toast merah, misal "Kode ini khusus kelas" / "Kode ini tidak berlaku untuk produk yang dipilih" / "Kode tidak ditemukan" |
| Produk yang cocok dilepas / dihapus | Voucher dilepas otomatis, total dihitung ulang |

**Contoh:** keranjang berisi Sarung jempol (Rp 50.000) dan Kipas (Rp 189.000), voucher 10% khusus Sarung jempol. Diskon = 10% × Rp 50.000 = Rp 5.000. Kipas tetap Rp 189.000.

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik Checkout | Ke Checkout membawa produk yang dicentang + voucher |
| Klik Lihat produk (keranjang kosong) | Ke daftar Produk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Produk dihapus / harga berubah | Tandai di item, total dihitung ulang server |

## Keputusan terbuka

- [ ] Voucher di admin perlu pengaturan **berlaku untuk**: semua, kelas saja, produk toko saja, atau produk tertentu, plus minimal belanja dan maksimal potongan (desain admin voucher belum diubah)
- [ ] Keranjang guest disimpan atau langsung minta masuk?

# Produk <Badge type="info" text="Usulan" />

<p class="lead">Admin mengelola produk toko (merch & aksesoris gaming): daftar, detail, tambah dan edit, termasuk variasi seperti warna dan isi. Isian mengikuti Shopee/Tokopedia supaya pindah dari marketplace mudah, tampilan memakai Preline.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

::: tip Desain & prototype
Unduh file FigCraft di atas, buka di FigCraft, lalu tekan **Present** (Alt+Cmd+Enter / Alt+Ctrl+Enter). Pilih flow **Produk**, **Pesanan**, **Kategori produk**, atau **Pengaturan toko**. Tombol, tab, dan menu sidebar Toko bisa diklik.
:::


## Struktur data

```
Produk  →  Variasi (maks 2 jenis)  →  Kombinasi (maks 50)
Sarung Jempol KYN Pro   Warna: Hitam, Merah, Biru     Hitam · 2 pasang   Rp28.000  stok 40
                        Isi: 2 pasang, 4 pasang       Hitam · 4 pasang   Rp50.000  stok 12
                                                      Merah · 2 pasang   nonaktif
```

| Data | Isi | Catatan |
|---|---|---|
| **Produk** | Foto (maks 5, foto pertama jadi sampul), nama, kategori, deskripsi, status (Aktif / Nonaktif), berat, P×L×T | Berat dipakai hitung ongkir RajaOngkir |
| **Jenis variasi** | Warna, Ukuran, Isi/Jumlah, Model/Tipe, Bahan, atau buat sendiri | Maks **2 jenis**, sama seperti Shopee/Tokopedia |
| **Pilihan** | Mis. Hitam, Merah. Warna boleh punya kode hex (swatch) | Nama warna umum otomatis dapat swatch, bisa diubah |
| **Kombinasi** | Harga, stok awal, SKU (opsional), aktif/nonaktif | Foto per warna di kolom pertama |
| **Tanpa variasi** | Harga, stok, SKU langsung di produk | Tombol **+ Tambah variasi** untuk beralih |

::: tip Isi cepat
Isi **Harga** dan **Stok awal** di atas tabel, klik **Terapkan ke semua**, lalu ubah yang beda saja.
:::

## Stok

Stok dicatat **per kombinasi** dan **setiap perubahan masuk Riwayat stok** (waktu, variasi, +/−, stok akhir, alasan, oleh siapa).

| Cara | Kapan | Tercatat sebagai |
|---|---|---|
| **Stok awal** | Diisi di form saat **tambah produk** | Admin · Stok awal |
| **Atur stok** | Detail produk › Atur stok: Tambah / Kurangi + jumlah + alasan wajib + catatan opsional | Admin · Restock, Retur dari pembeli, Rusak / hilang, Koreksi hitung |
| **Checkout** | Pembeli checkout, stok langsung dipesan | Sistem · Pesanan #… |
| **Batal** | Tidak dibayar sampai batas waktu, atau dibatalkan admin | Sistem · Pesanan #… dibatalkan (stok kembali) |

### Status & warna stok di daftar

| Tampilan | Kondisi | Warna |
|---|---|---|
| **Status** | Toggle **Aktif / Nonaktif** langsung di tabel (sama dengan switch *Tampilkan di toko* di form). Nonaktif = tidak tampil di toko | Biru = aktif, abu = nonaktif |
| Stok normal | Total stok **> 5** | Hitam |
| Stok **menipis** | Total stok **1–5** (aturan tetap sistem) | Oranye, teks "· menipis" |
| Stok **habis** | Total stok **0** | Merah, teks "· habis". Produk tetap aktif tapi tidak bisa dibeli |

Aturan yang sama dipakai per variasi di Detail produk. Habis bukan status: produk aktif yang stoknya 0 tampil "Stok habis" di toko.

::: warning Stok tidak diedit di form
Saat **Edit produk**, kolom stok hanya tampil (read-only). Mengubah stok wajib lewat **Atur stok** supaya selalu ada riwayatnya.
:::

::: tip Otomatis
URL produk (slug) dibuat dari nama produk. Kondisi produk selalu **Baru**.
:::

::: info Tidak masuk MVP
Pre-order, min/maks beli, SKU induk, impor dari Shopee, aksi massal (checkbox) di daftar, harga coret, SKU otomatis, multi-gudang, dan stok opname.
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar produk" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk.png" />
  <StateCard name="Detail produk" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk-detail.png" />
  <StateCard name="Atur stok (modal)" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk-atur-stok.png" />
  <StateCard name="Tambah produk" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk-form.png" />
  <StateCard name="Edit produk" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk-edit.png" />
  <StateCard name="Form tanpa variasi" when="mcb-admin-toko · Produk (usulan)" img="/screens/admin-produk-form-tanpa-variasi.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/produk-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-produk.png" />
  <StateCard name="Detail" when="Klik nama produk / Detail" img="/screens/admin-produk-detail.png" />
  <StateCard name="Atur stok" when="Klik Atur stok di Detail" img="/screens/admin-produk-atur-stok.png" />
  <StateCard name="Tambah produk" when="Klik + Tambah produk" img="/screens/admin-produk-form.png" />
  <StateCard name="Edit produk" when="Klik Edit, stok read-only" img="/screens/admin-produk-edit.png" />
  <StateCard name="Error validasi" when="Simpan dengan isian salah / kosong" img="/screens/admin-produk-error.png" />
  <StateCard name="Form tanpa variasi" when="Produk satu harga" img="/screens/admin-produk-form-tanpa-variasi.png" />
  <StateCard name="Pilih jenis & warna" when="Dropdown jenis dan popover warna" img="/screens/admin-produk-variasi.png" />
  <StateCard name="Daftar kosong" when="Belum ada produk" img="/screens/admin-produk-kosong.png" />
  <StateCard name="Hapus" when="Klik Hapus" img="/screens/admin-produk-hapus.png" />
  <StateCard name="Hapus ditolak" when="Produk masih di pesanan aktif" img="/screens/admin-produk-hapus-ditolak.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik nama produk / Detail | Ke Detail produk |
| Klik + Tambah produk | Ke Tambah produk |
| Klik Edit | Ke Edit produk |
| Klik Hapus | Modal konfirmasi, atau modal ditolak jika ada pesanan aktif |
| Simpan produk / Batal | Kembali ke Daftar produk |
| Klik Atur stok / Simpan stok | Buka modal / tutup modal, stok & riwayat diperbarui |

## Edge case

| Kasus | Penanganan |
|---|---|
| Lebih dari 50 kombinasi | Tidak bisa tambah pilihan lagi, tampil pesan batas |
| Hapus jenis variasi | Konfirmasi, harga & stok kombinasi ikut terhapus |
| Kombinasi nonaktif | Tidak tampil / tidak bisa dibeli customer |
| Stok semua kombinasi 0 | Produk tampil Habis di toko |
| Hapus produk yang ada di pesanan belum selesai | Ditolak, tawarkan Nonaktifkan produk |
| Berat kosong | Simpan ditolak: field merah + ringkasan error di atas form |
| SKU sama dengan produk lain | Ditolak, minta SKU unik |
| Kurangi stok lebih dari stok sekarang | Ditolak, stok tidak boleh minus |
| Atur stok tanpa alasan | Tombol Simpan stok nonaktif |
| Dua pembeli checkout stok terakhir bersamaan | Yang pertama dapat, yang kedua ditolak (cek stok di server) |

## Keputusan terbuka

- [ ] Ukuran maksimal per foto (usulan 2 MB). Jumlah foto sudah diputuskan: maks 5
- [ ] SKU kosong: dibiarkan kosong atau dibuat otomatis?
- [ ] Batas stok menipis (usulan ≤ 5, aturan tetap sistem)

# Produk <Badge type="info" text="Usulan" />

<p class="lead">Admin mengelola produk toko (merch & aksesoris gaming): daftar, detail, tambah dan edit, termasuk variasi seperti warna dan isi. Isian mengikuti Shopee/Tokopedia supaya pindah dari marketplace mudah, tampilan memakai Preline.</p>

<FeatureMeta :role="['Admin']" ds="Preline" figma="https://www.figma.com" />

## Struktur data

```
Produk  →  Variasi (maks 2 jenis)  →  Kombinasi (maks 50)
Sarung Jempol KYN Pro   Warna: Hitam, Merah, Biru     Hitam · 2 pasang   Rp28.000  stok 40
                        Isi: 2 pasang, 4 pasang       Hitam · 4 pasang   Rp50.000  stok 12
                                                      Merah · 2 pasang   nonaktif
```

| Data | Isi | Catatan |
|---|---|---|
| **Produk** | Foto (maks 9), nama, kategori, deskripsi, status, berat, P×L×T | Berat dipakai hitung ongkir RajaOngkir |
| **Jenis variasi** | Warna, Ukuran, Isi/Jumlah, Model/Tipe, Bahan, atau buat sendiri | Maks **2 jenis**, sama seperti Shopee/Tokopedia |
| **Pilihan** | Mis. Hitam, Merah. Warna boleh punya kode hex (swatch) | Nama warna umum otomatis dapat swatch, bisa diubah |
| **Kombinasi** | Harga, stok, SKU (opsional), aktif/nonaktif | Foto per warna di kolom pertama |
| **Tanpa variasi** | Harga, stok, SKU langsung di produk | Tombol **+ Tambah variasi** untuk beralih |

::: tip Isi cepat
Isi **Harga** dan **Stok** di atas tabel, klik **Terapkan ke semua**, lalu ubah yang beda saja.
:::

::: info Tidak masuk MVP
Impor dari Shopee, aksi massal (checkbox) di daftar, harga coret, dan SKU otomatis.
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar produk" when="mcb-admin · Produk (usulan)" img="/screens/admin-produk.png" />
  <StateCard name="Detail produk" when="mcb-admin · Produk (usulan)" img="/screens/admin-produk-detail.png" />
  <StateCard name="Tambah / edit produk" when="mcb-admin · Produk (usulan)" img="/screens/admin-produk-form.png" />
  <StateCard name="Form tanpa variasi" when="mcb-admin · Produk (usulan)" img="/screens/admin-produk-form-tanpa-variasi.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/produk-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-produk.png" />
  <StateCard name="Detail" when="Klik nama produk / Detail" img="/screens/admin-produk-detail.png" />
  <StateCard name="Form dengan variasi" when="Klik + Tambah produk / Edit" img="/screens/admin-produk-form.png" />
  <StateCard name="Form tanpa variasi" when="Produk satu harga" img="/screens/admin-produk-form-tanpa-variasi.png" />
  <StateCard name="Pilih jenis & warna" when="Dropdown jenis dan popover warna" img="/screens/admin-produk-variasi.png" />
  <StateCard name="Daftar kosong" when="Belum ada produk" />
  <StateCard name="Hapus" when="Konfirmasi sebelum hapus produk" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik nama produk / Detail | Ke Detail produk |
| Klik + Tambah produk / Edit | Ke Form produk |
| Simpan produk / Batal | Kembali ke Daftar produk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Lebih dari 50 kombinasi | Tidak bisa tambah pilihan lagi, tampil pesan batas |
| Hapus jenis variasi | Konfirmasi, harga & stok kombinasi ikut terhapus |
| Kombinasi nonaktif | Tidak tampil / tidak bisa dibeli customer |
| Stok semua kombinasi 0 | Produk tampil Habis di toko |
| Hapus produk yang ada di pesanan aktif | Usulan: hanya bisa diubah ke Nonaktif |
| Berat kosong | Simpan ditolak, ongkir butuh berat |
| SKU sama dengan produk lain | Ditolak, minta SKU unik |

## Keputusan terbuka

- [ ] Batas foto produk dan ukurannya (usulan 9 foto, maks 2 MB)
- [ ] SKU kosong: dibiarkan kosong atau dibuat otomatis?
- [ ] Stok berkurang saat checkout atau saat dibayar?
- [ ] Perlu fitur pre-order dan min/maks beli di MVP?

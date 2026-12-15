# Produk

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

<p class="lead">Admin mengelola produk toko: daftar, detail, tambah, edit, variasi, dan stok.</p>

## Isi produk

| Isian | Aturan |
|---|---|
| **Foto** | Maks 5. Foto pertama jadi sampul. JPG / PNG / WebP, maks 2 MB per foto, min. 500×500 px, disarankan 1:1. Dikompres otomatis |
| **Nama** | Teks |
| **Kategori** | Dropdown dari halaman [Kategori](/toko/admin-kategori-produk). Satu produk satu kategori |
| **Deskripsi** | Teks panjang |
| **Berat & ukuran (P×L×T)** | Berat wajib, dipakai hitung ongkir RajaOngkir |
| **Tampilkan di toko** | On / off. Off = produk tidak tampil di toko |
| **Harga, stok awal, SKU** | Diisi per kombinasi variasi, atau langsung di produk kalau tanpa variasi |

Otomatis dari sistem: URL produk (slug) dibuat dari nama, kondisi produk selalu **Baru**.

## Variasi

Contoh: *Sarung Jempol KYN Pro* dengan Warna (Hitam, Merah) × Isi (2 pasang, 4 pasang) = 4 kombinasi.

| Isian | Aturan |
|---|---|
| **Jenis variasi** | Maks 2 jenis: Warna, Ukuran, Isi/Jumlah, Model/Tipe, Bahan, atau buat sendiri |
| **Pilihan** | Mis. Hitam, Merah. Warna punya swatch (otomatis untuk warna umum, bisa diubah) |
| **Kombinasi** | Maks 50. Tiap kombinasi punya harga, stok awal, SKU, dan aktif / nonaktif |
| **SKU** | Opsional, tidak dibuat otomatis. Kalau diisi, wajib unik |
| **Foto per warna** | Opsional, di kolom pertama tabel kombinasi |

Isi cepat: isi Harga dan Stok awal di atas tabel, klik **Terapkan ke semua**, lalu ubah yang beda saja.

Tanpa variasi: harga, stok, dan SKU diisi langsung di produk. Tombol **+ Tambah variasi** untuk beralih.

## Stok

Stok dicatat per kombinasi. Setiap perubahan masuk **Riwayat stok** (waktu, variasi, +/−, stok akhir, alasan, oleh siapa).

| Cara | Kapan | Tercatat sebagai |
|---|---|---|
| **Stok awal** | Saat tambah produk | Admin · Stok awal |
| **Atur stok** | Detail produk → Atur stok: Tambah / Kurangi, jumlah, alasan (wajib), catatan | Admin · Restock / Retur / Rusak / Koreksi |
| **Checkout** | Pembeli checkout, stok langsung dipesan | Sistem · Pesanan #… |
| **Batal** | Tidak dibayar sampai batas waktu, atau dibatalkan admin | Sistem · stok kembali |

Saat **Edit produk**, stok hanya tampil (tidak bisa diubah). Mengubah stok wajib lewat **Atur stok** supaya selalu ada riwayatnya.

### Label stok di daftar

| Label | Kondisi |
|---|---|
| Normal (hitam) | Stok > 5 |
| **Menipis** (oranye) | Stok 1–5 (aturan tetap sistem) |
| **Habis** (merah) | Stok 0. Produk tetap aktif, tapi tidak bisa dibeli |

Aturan yang sama dipakai per variasi di Detail produk.

## User Interface

<StateGrid>
  <StateCard name="Daftar produk" when="mcb-admin-toko · Produk" img="/screens/admin-produk.png" />
  <StateCard name="Detail produk" when="mcb-admin-toko · Produk" img="/screens/admin-produk-detail.png" />
  <StateCard name="Atur stok (modal)" when="mcb-admin-toko · Produk" img="/screens/admin-produk-atur-stok.png" />
  <StateCard name="Tambah produk" when="mcb-admin-toko · Produk" img="/screens/admin-produk-form.png" />
  <StateCard name="Edit produk" when="mcb-admin-toko · Produk" img="/screens/admin-produk-edit.png" />
  <StateCard name="Form tanpa variasi" when="mcb-admin-toko · Produk" img="/screens/admin-produk-form-tanpa-variasi.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/produk-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-produk.png" />
  <StateCard name="Daftar kosong" when="Belum ada produk" img="/screens/admin-produk-kosong.png" />
  <StateCard name="Detail" when="Klik nama produk / Detail" img="/screens/admin-produk-detail.png" />
  <StateCard name="Atur stok" when="Klik Atur stok di Detail" img="/screens/admin-produk-atur-stok.png" />
  <StateCard name="Tambah produk" when="Klik + Tambah produk" img="/screens/admin-produk-form.png" />
  <StateCard name="Form tanpa variasi" when="Produk satu harga" img="/screens/admin-produk-form-tanpa-variasi.png" />
  <StateCard name="Pilih jenis & warna" when="Dropdown jenis dan popover warna" img="/screens/admin-produk-variasi.png" />
  <StateCard name="Edit produk" when="Klik Edit, stok hanya tampil" img="/screens/admin-produk-edit.png" />
  <StateCard name="Error validasi" when="Simpan dengan isian salah / kosong" img="/screens/admin-produk-error.png" />
  <StateCard name="Hapus" when="Klik Hapus" img="/screens/admin-produk-hapus.png" />
  <StateCard name="Hapus ditolak" when="Produk masih di pesanan aktif" img="/screens/admin-produk-hapus-ditolak.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik nama produk / Detail | Ke Detail produk |
| Klik + Tambah produk | Ke Tambah produk |
| Klik Edit | Ke Edit produk |
| Simpan produk / Batal | Kembali ke Daftar produk |
| Klik Hapus | Modal konfirmasi, atau modal ditolak jika ada pesanan aktif |
| Klik Atur stok → Simpan stok | Modal tertutup, stok dan riwayat diperbarui |

## Edge case

| Kasus | Penanganan |
|---|---|
| Isian wajib kosong (mis. berat) | Field merah + pesan di bawahnya, ringkasan error di atas form |
| Foto lebih dari 2 MB / format lain | Foto ditolak: "Maks 2 MB, format JPG / PNG / WebP" |
| Foto lebih kecil dari 500×500 px | Foto ditolak: "Minimal 500×500 px" |
| SKU sama dengan produk lain | Pesan di bawah field: "SKU sudah dipakai" |
| Lebih dari 50 kombinasi | Tidak bisa tambah pilihan lagi, tampil pesan batas |
| Hapus jenis variasi | Konfirmasi dulu, harga dan stok kombinasinya ikut terhapus |
| Kombinasi nonaktif | Tidak tampil dan tidak bisa dibeli |
| Semua kombinasi stok 0 | Produk tampil "Stok habis" di toko |
| Kurangi stok melebihi stok sekarang | Ditolak, stok tidak boleh minus |
| Atur stok tanpa alasan | Tombol Simpan stok nonaktif |
| Hapus produk yang ada di pesanan belum selesai | Ditolak, ditawarkan Nonaktifkan produk |
| Dua pembeli checkout stok terakhir bersamaan | Yang pertama dapat, yang kedua ditolak (stok dicek di server) |

## Keputusan terbuka

- [ ] Isian mana saja yang wajib, dan batasnya: panjang nama, panjang deskripsi, harga minimal, rentang berat
- [ ] Kategori boleh dikosongkan (jadi *Tanpa kategori*) atau wajib dipilih?

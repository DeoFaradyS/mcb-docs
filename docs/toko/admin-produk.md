# Produk

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

<p class="lead">Halaman admin untuk melihat, menambah, mengubah, dan menghapus produk, serta mengatur stok.</p>

## Daftar produk

| Bagian | Aturan |
|---|---|
| **Cari** | Cari pakai nama produk atau SKU |
| **Filter** | Hanya Kategori |
| **Kolom** | Produk, Kategori, Variasi, Harga, Stok, Status, Aksi (Detail, Edit, Hapus) |
| **Urutkan** | Variasi, Harga, Stok. Klik sekali: kecil ke besar. Klik lagi: dibalik. Harga berentang dihitung dari harga terendah |
| **Status** | Toggle. Biru = tampil di toko, abu-abu = disembunyikan. Langsung tersimpan dan muncul notifikasi |
| **Urutan awal** | Terbaru ditambahkan di atas |

## Isian produk

| Isian | Aturan |
|---|---|
| **Foto** | Wajib minimal 1, maks 5, foto pertama jadi sampul. JPG / PNG / WebP, maks 2 MB, minimal 500×500 px (disarankan 1:1). Dikompres otomatis |
| **Nama** | Wajib, maks 120 karakter |
| **Kategori** | Wajib, pilih satu dari halaman [Kategori](/toko/admin-kategori-produk) |
| **Deskripsi** | Opsional, maks 2.000 karakter |
| **Berat** | Wajib, 1–30.000 gram, untuk 1 barang setelah dikemas |
| **Ukuran paket** | Wajib: Panjang, Lebar, Tinggi dalam cm, untuk 1 barang setelah dikemas |
| **Tampilkan di toko** | Mati = produk disembunyikan dari toko |
| **Harga, stok awal** | Wajib. Harga minimal Rp100. Diisi per kombinasi variasi, tanpa variasi diisi langsung di produk |
| **SKU** | Opsional |

Berat dipakai untuk hitung ongkir. Berat dan ukuran paket dikirim ke Komerce saat [Buat resi](/toko/admin-pesanan#atur-pengiriman), jadi keduanya wajib.

Sistem mengisi otomatis: URL produk (dari nama) dan kondisi produk (selalu **Baru**).

## Variasi

Contoh: Warna (Hitam, Merah) × Isi (2 pasang, 4 pasang) = 4 kombinasi.

| Isian | Aturan |
|---|---|
| **Jenis variasi** | Maks 2: Warna, Ukuran, Isi/Jumlah, Model/Tipe, Bahan, atau buat sendiri |
| **Pilihan** | Mis. Hitam, Merah. Warna punya contoh warna yang bisa diubah |
| **Kombinasi** | Maks 50. Tiap kombinasi punya harga, stok, SKU, dan aktif / nonaktif |
| **SKU** | Opsional, diisi manual. Tidak boleh sama |
| **Foto per warna** | Opsional, di kolom pertama tabel |

Isi cepat: isi Harga dan Stok awal di atas tabel, klik **Terapkan ke semua**, lalu ubah yang berbeda.

Variasi tidak wajib. Tanpa variasi: isi **Harga** dan **Stok awal**, tabel variasi tampil kosong. Klik **+ Tambah variasi** untuk mulai.

## Edit produk

Form edit sama dengan form tambah. Bedanya:

- Judul **Edit produk**, tombol **Simpan perubahan**.
- **Stok hanya bisa dilihat.** Ubah stok lewat **Atur stok**.
- **Batal** saat ada perubahan memunculkan konfirmasi **Buang perubahan?**
- Setelah tersimpan, admin kembali ke daftar produk dan muncul notifikasi.

## Stok

Stok dicatat per kombinasi. Semua perubahan masuk **Riwayat stok**: waktu, variasi, jumlah +/−, stok akhir, alasan, dan pelaku.

| Cara | Kapan | Tercatat sebagai |
|---|---|---|
| **Stok awal** | Saat tambah produk | Admin · Stok awal |
| **Atur stok** | Detail produk → Atur stok. Pilih Tambah / Kurangi, isi jumlah dan alasan (catatan opsional) | Admin · Restock / Retur / Rusak / Koreksi |
| **Checkout** | Pembeli checkout, stok langsung dipesan | Sistem · Pesanan #… |
| **Batal** | Pesanan tidak dibayar tepat waktu atau dibatalkan admin | Sistem · stok kembali |

### Warna stok

Berlaku di daftar dan Detail produk.

| Warna angka | Arti |
|---|---|
| Hitam | Stok 5 atau lebih |
| Merah | Stok 0–4. Jika 0, produk tetap aktif tapi tidak bisa dibeli |

## User Interface

### Daftar

<StateGrid>
  <StateCard name="Daftar produk" when="Halaman dibuka" img="/screens/admin-produk.png" />
  <StateCard name="Daftar kosong" when="Belum ada produk" img="/screens/admin-produk-kosong.png" />
  <StateCard name="Tidak ada hasil" when="Pencarian tidak ketemu" img="/screens/admin-produk-tidak-ada-hasil.png" />
  <StateCard name="Hapus" when="Klik Hapus" img="/screens/admin-produk-hapus.png" />
  <StateCard name="Hapus ditolak" when="Produk masih ada di pesanan aktif" img="/screens/admin-produk-hapus-ditolak.png" />
</StateGrid>

### Tambah produk

<StateGrid>
  <StateCard name="Form kosong" when="Klik + Tambah produk, tanpa variasi" img="/screens/admin-produk-form-kosong.png" />
  <StateCard name="Form terisi" when="Dua jenis variasi" img="/screens/admin-produk-form.png" />
  <StateCard name="Satu variasi" when="Satu jenis variasi" img="/screens/admin-produk-form-satu-variasi.png" />
  <StateCard name="Pilih jenis & warna" when="Dropdown jenis dan pilihan warna" img="/screens/admin-produk-variasi.png" />
  <StateCard name="Error" when="Simpan dengan isian wajib kosong" img="/screens/admin-produk-error.png" />
</StateGrid>

### Edit produk

<StateGrid>
  <StateCard name="Edit produk" when="Klik Edit" img="/screens/admin-produk-edit.png" />
  <StateCard name="Error" when="Simpan dengan isian wajib kosong" img="/screens/admin-produk-edit-error.png" />
  <StateCard name="Buang perubahan" when="Klik Batal saat ada perubahan" img="/screens/admin-produk-edit-batal.png" />
  <StateCard name="Tersimpan" when="Simpan berhasil" img="/screens/admin-produk-edit-tersimpan.png" />
</StateGrid>

### Detail & atur stok

<StateGrid>
  <StateCard name="Detail produk" when="Klik nama produk / Detail" img="/screens/admin-produk-detail.png" />
  <StateCard name="Tambah stok" when="Klik Atur stok" img="/screens/admin-produk-atur-stok.png" />
  <StateCard name="Kurangi stok" when="Klik tab Kurangi" img="/screens/admin-produk-atur-stok-kurangi.png" />
  <StateCard name="Jumlah kosong" when="Simpan tanpa jumlah" img="/screens/admin-produk-atur-stok-error-kosong.png" />
  <StateCard name="Melebihi stok" when="Kurangi lebih dari stok" img="/screens/admin-produk-atur-stok-error-lebih.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/produk-admin.drawio" />

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik nama produk / Detail | Buka Detail produk |
| Klik + Tambah produk | Buka Tambah produk |
| Klik Edit | Buka Edit produk |
| Simpan produk (tambah) | Kembali ke daftar |
| Simpan perubahan (edit) | Kembali ke daftar + notifikasi **Perubahan produk disimpan.** |
| Batal tanpa perubahan | Kembali ke daftar |
| Batal di Edit saat ada perubahan | Konfirmasi: **Lanjut edit** atau **Buang perubahan** |
| Klik Hapus | Konfirmasi hapus, atau ditolak jika ada pesanan aktif |
| Simpan stok | Modal tertutup, stok dan riwayat diperbarui |

## Edge case

| Kasus | Penanganan |
|---|---|
| Isian wajib kosong | Ringkasan error di atas form, field merah + pesan di bawahnya, mis. "Ukuran paket wajib diisi" |
| Foto lebih dari 2 MB / format lain | Ditolak: "Maks 2 MB, format JPG / PNG / WebP" |
| Foto kurang dari 500×500 px | Ditolak: "Minimal 500×500 px" |
| SKU sudah dipakai produk lain | Pesan di bawah field: "SKU sudah dipakai" |
| Sudah 50 kombinasi | Tidak bisa tambah pilihan, tampil pesan batas |
| Hapus jenis variasi | Minta konfirmasi, harga dan stok kombinasinya ikut terhapus |
| Kombinasi nonaktif | Tidak tampil dan tidak bisa dibeli |
| Pencarian tidak ketemu | "Tidak ada hasil", "Coba kata kunci lain.", tombol Hapus pencarian |
| Semua kombinasi stok 0 | Di toko tampil "Stok habis" |
| Kurangi melebihi stok | Ditolak, stok tidak boleh minus |
| Atur stok tanpa alasan | Tombol Simpan stok nonaktif |
| Hapus produk di pesanan belum selesai | Ditolak, ditawarkan **Nonaktifkan produk** |
| Dua pembeli rebutan stok terakhir | Yang pertama dapat, yang kedua ditolak (dicek di server) |


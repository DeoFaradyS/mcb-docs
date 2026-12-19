# Kategori

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

<p class="lead">Admin › Toko › Kategori. Admin mengelompokkan produk toko ke dalam kategori (mis. Sarung jempol, Mousepad, Merch).</p>

## Isi kategori

| Isian | Aturan |
|---|---|
| **Nama** | Wajib, maks 30 karakter, tidak boleh sama (huruf besar/kecil dianggap sama) |
| **Tampilkan di toko** | On / off |
| **Urutan** | Diatur dengan seret baris |
| **Jumlah produk** | Dihitung otomatis, hanya angka |

Satu produk hanya punya **satu kategori**, dipilih di form produk.

## Cara kerja

| Aksi | Hasil |
|---|---|
| **Seret ⋮⋮** | Urutan filter kategori di toko dan dropdown di form produk ikut berubah |
| **Tampil off** | Kategori hilang dari filter toko, produknya tetap dijual |
| **Belum ada produk aktif** | Kategori tidak muncul di filter toko walau Tampil on, supaya pembeli tidak membuka kategori kosong |
| **Tambah / Edit** | Modal berisi Nama + Tampilkan di toko |
| **Hapus** | Selalu bisa. Produk di dalamnya jadi *Tanpa kategori* dan tetap dijual |

## User Interface

<StateGrid>
  <StateCard name="Daftar kategori" when="mcb-admin-toko · Kategori produk" img="/screens/admin-kategori-produk.png" />
  <StateCard name="Tambah kategori (modal)" when="mcb-admin-toko · Kategori produk" img="/screens/admin-kategori-tambah.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kategori-produk-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-kategori-produk.png" />
  <StateCard name="Daftar kosong" when="Belum ada kategori" img="/screens/admin-kategori-kosong.png" />
  <StateCard name="Tambah" when="Klik + Tambah kategori" img="/screens/admin-kategori-tambah.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-kategori-edit.png" />
  <StateCard name="Error nama kosong" when="Simpan dengan nama kosong" img="/screens/admin-kategori-error-kosong.png" />
  <StateCard name="Error nama sudah dipakai" when="Nama sama dengan kategori lain" img="/screens/admin-kategori-error-dipakai.png" />
  <StateCard name="Hapus" when="Kategori tanpa produk" img="/screens/admin-kategori-hapus.png" />
  <StateCard name="Hapus berisi produk" when="Kategori masih dipakai produk, ada peringatan" img="/screens/admin-kategori-hapus-berisi.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik + Tambah kategori / Edit | Buka modal form, tetap di Daftar |
| Simpan / Batal | Tutup modal, kembali ke Daftar |

## Edge case

| Kasus | Penanganan |
|---|---|
| Nama kosong | Pesan merah di bawah field: "Nama kategori wajib diisi" |
| Nama lebih dari 30 karakter | Pesan merah di bawah field: "Maksimal 30 karakter" |
| Nama sama dengan kategori lain | Pesan merah di bawah field: "Nama kategori sudah dipakai". Huruf besar/kecil dianggap sama ("Merch" = "merch") |
| Hapus kategori yang masih punya produk | Boleh. Produknya jadi *Tanpa kategori* (tetap dijual, tidak muncul di filter kategori mana pun) |
| Kategori Tampil off | Produk di dalamnya tetap dijual, tapi filter kategori tidak muncul di toko |
| Ganti nama kategori | Otomatis berlaku untuk semua produk di kategori itu |

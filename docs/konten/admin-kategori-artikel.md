# Kategori

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-konten.figcraft" />

<p class="lead">Admin › Konten › Kategori. Admin mengelompokkan artikel ke dalam kategori (mis. Sniping & Jarak Jauh). Polanya sama persis dengan <a href="/mcb-docs/toko/admin-kategori-produk">Kategori produk</a>.</p>

Kategori artikel, kategori produk, dan kategori kelas dibuat **terpisah per modul**, tidak saling pakai. Di sidebar dan judul header, menunya cukup bernama **Kategori** (di bawah grup Konten).

## Isi kategori

| Isian | Aturan |
|---|---|
| Nama | Wajib, maks. 30 karakter, tidak boleh sama (huruf besar/kecil dianggap sama) |
| Tampilkan di halaman Artikel | On / off |
| Urutan | Diatur dengan seret baris |
| Jumlah artikel | Dihitung otomatis, hanya angka |

Satu artikel hanya punya **satu kategori**, dipilih di [form artikel](/konten/admin-artikel#isian).

## Cara kerja

| Aksi | Hasil |
|---|---|
| Seret ⋮⋮ | Urutan chip kategori di halaman Artikel dan dropdown di form artikel ikut berubah |
| Tampil off | Chip kategori hilang dari halaman Artikel, artikelnya tetap tampil |
| Belum ada artikel | Chip kategori tidak muncul di halaman Artikel walau Tampil on |
| Tambah / Edit | Modal berisi Nama + Tampilkan di halaman Artikel |
| Hapus | Selalu bisa. Artikel di dalamnya jadi *Tanpa kategori* dan tetap tampil |

## User Interface

<StateGrid>
  <StateCard name="Daftar kategori" when="mcb-admin-konten · Kategori artikel" img="/screens/admin-kategori-artikel.png" />
  <StateCard name="Tambah kategori (modal)" when="mcb-admin-konten · Kategori artikel" img="/screens/admin-kategori-artikel-tambah.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kategori-artikel-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-kategori-artikel.png" />
  <StateCard name="Daftar kosong" when="Belum ada kategori" img="/screens/admin-kategori-artikel-kosong.png" />
  <StateCard name="Tambah" when="Klik + Tambah kategori" img="/screens/admin-kategori-artikel-tambah.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-kategori-artikel-edit.png" />
  <StateCard name="Error nama kosong" when="Simpan dengan nama kosong" img="/screens/admin-kategori-artikel-error-kosong.png" />
  <StateCard name="Error nama sudah dipakai" when="Nama sama dengan kategori lain" img="/screens/admin-kategori-artikel-error-dipakai.png" />
  <StateCard name="Hapus" when="Kategori tanpa artikel" img="/screens/admin-kategori-artikel-hapus.png" />
  <StateCard name="Hapus berisi artikel" when="Kategori masih dipakai artikel, ada peringatan" img="/screens/admin-kategori-artikel-hapus-berisi.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah kategori / Edit | Modal form terbuka, tetap di daftar |
| Klik Simpan / Batal | Modal tutup, kembali ke daftar |

## Edge case

| Kasus | Penanganan |
|---|---|
| Nama kosong | Pesan merah di bawah isian: "Nama kategori wajib diisi" |
| Nama lebih dari 30 karakter | Pesan merah di bawah isian: "Maksimal 30 karakter" |
| Nama sama dengan kategori lain | Pesan merah di bawah isian: "Nama kategori sudah dipakai". Huruf besar/kecil dianggap sama |
| Hapus kategori yang masih punya artikel | Boleh. Artikelnya jadi *Tanpa kategori*, tetap tampil, tidak masuk filter kategori mana pun |
| Kategori Tampil off | Artikel di dalamnya tetap tampil, tapi chip kategorinya tidak muncul |
| Ganti nama kategori | Otomatis berlaku untuk semua artikel di kategori itu |

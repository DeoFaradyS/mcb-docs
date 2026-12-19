# Banner (admin)

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-konten.figcraft" />

<p class="lead">Admin mengatur slide gambar di Beranda: tambah, ubah urutan, tampilkan atau sembunyikan, dan hapus.</p>

Tampilan di customer: [Beranda](/konten/beranda).

## User Interface

<StateGrid>
  <StateCard name="Daftar banner" when="mcb-admin-konten · Banner" img="/screens/admin-banner.png" />
  <StateCard name="Tambah banner" when="mcb-admin-konten · Banner" img="/screens/admin-banner-tambah.png" />
</StateGrid>

## Daftar banner

Pola sama dengan [Kategori produk](/toko/admin-kategori-produk).

| Bagian | Aturan |
|---|---|
| Kolom | ⋮⋮, Gambar, Link tujuan, Tampil, Edit / Hapus |
| Urutan | Seret baris lewat ⋮⋮. Urutan di sini = urutan slide di Beranda |
| Tampil | Switch. Langsung tersimpan, tanpa tombol Simpan |
| Jumlah | Maks. 5 banner. Tanpa pencarian dan pagination |

## Isian

Tambah dan edit lewat modal. Isian wajib ditandai bintang merah **\***.

| Isian | Wajib? | Aturan |
|---|---|---|
| Gambar | Ya | 1 gambar untuk desktop dan HP. Rasio 3:1 (mis. 1440 × 480 px), JPG / PNG, maks. 2 MB |
| Link tujuan | Tidak | Diawali / (halaman di situs, mis. /langganan) atau https:// (link luar). Kosong = banner tidak bisa diklik |

Banner baru langsung tampil di Beranda, ditaruh di urutan paling bawah.

::: tip Untuk dev
Di HP, gambar dipotong kiri-kanan (object-fit: cover). Admin perlu menaruh teks penting di tengah gambar.
:::

## Activity diagram

<DrawioViewer src="/diagram/banner-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-banner.png" />
  <StateCard name="Tambah / edit" when="Klik + Tambah Banner atau Edit" img="/screens/admin-banner-tambah.png" />
  <StateCard name="Error isian" when="Klik Simpan, ada isian salah" img="/screens/admin-banner-error.png" />
  <StateCard name="Konfirmasi hapus" when="Klik Hapus" img="/screens/admin-banner-hapus.png" />
  <StateCard name="Berhasil" when="Simpan / hapus berhasil" img="/screens/admin-banner-berhasil.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah Banner | Modal "Tambah banner" |
| Klik Edit | Modal "Edit banner", isian sudah terisi |
| Klik Simpan, isian benar | Modal tutup, toast "Banner berhasil ditambahkan" / "Banner berhasil diperbarui" |
| Klik Batal atau ✕ | Modal tutup, tidak ada yang disimpan |
| Klik Hapus banner di modal konfirmasi | Banner terhapus, toast "Banner berhasil dihapus" |

## Pesan error

Isian salah diberi garis merah dan pesan merah di bawahnya (gaya Preline). Untuk gambar, garis kotak upload ikut merah.

| Isian | Kasus | Pesan |
|---|---|---|
| Gambar | Kosong | Gambar wajib diunggah. |
| Gambar | Bukan JPG / PNG, atau lebih dari 2 MB | Gambar harus JPG atau PNG, maks. 2 MB. |
| Link tujuan | Tidak diawali / atau https:// | Link harus diawali / atau https:// |

## Edge case

| Kasus | Penanganan |
|---|---|
| Sudah 5 banner | Tombol + Tambah Banner nonaktif, tooltip "Maks. 5 banner. Hapus salah satu dulu." |
| Semua banner disembunyikan / kosong | Section banner di Beranda tidak tampil |
| Hanya 1 banner tampil | Di Beranda tanpa panah dan titik, tidak geser otomatis |
| Link luar (https://) | Dibuka di tab baru |

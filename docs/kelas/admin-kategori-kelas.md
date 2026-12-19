# Kategori

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-kelas.figcraft" />

<p class="lead">Admin mengelompokkan kelas per jenis skill, misalnya Shooting atau Movement. Polanya sama dengan <a href="/mcb-docs/konten/admin-kategori-artikel">Kategori artikel</a> dan <a href="/mcb-docs/toko/admin-kategori-produk">Kategori produk</a>.</p>

Kategori kelas, artikel, dan produk **terpisah per modul**. Di sidebar menunya cukup bernama **Kategori**, di bawah grup Kelas.

## Isian

| Isian | Aturan |
|---|---|
| Nama | Wajib, maks. 30 karakter, tidak boleh sama (huruf besar/kecil dianggap sama) |
| Tampilkan di halaman Kelas | Switch on / off |

Tambah dan edit lewat **modal**. Kolom tabel: ⋮⋮, Nama kategori, Jumlah kelas (otomatis), Tampil, Edit / Hapus.

Kategori di [form kelas](/kelas/admin-kelas) **opsional**. Kelas tanpa kategori hanya muncul di filter "Semua".

## Cara kerja

| Aksi | Hasil |
|---|---|
| Seret ⋮⋮ | Urutan filter di halaman Kelas dan dropdown di form kelas ikut berubah |
| Tampil off | Filter kategori hilang dari halaman Kelas. Kelasnya tetap tampil |
| Belum ada kelas Terbit | Filter kategori tidak muncul walau Tampil on |
| Ganti nama | Berlaku untuk semua kelas di kategori itu |
| Hapus kategori tanpa kelas | Modal konfirmasi biasa |
| Hapus kategori yang masih dipakai | Boleh. Modal menyebut jumlah kelas. Kelasnya tidak terhapus, hanya jadi tanpa kategori |

## User Interface

<StateGrid>
  <StateCard name="Daftar kategori" when="mcb-admin-kelas · Kategori" img="/screens/admin-kategori-kelas.png" />
  <StateCard name="Tambah kategori" when="mcb-admin-kelas · Kategori" img="/screens/admin-kategori-kelas-tambah.png" />
</StateGrid>

## Activity diagram

Alur tambah / edit kategori dan hapus kategori.

<DrawioViewer src="/diagram/kategori-kelas-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-kategori-kelas.png" />
  <StateCard name="Belum ada kategori" when="Belum ada data" img="/screens/admin-kategori-kelas-kosong.png" />
  <StateCard name="Tidak ada hasil" when="Cari tidak ketemu" img="/screens/admin-kategori-kelas-tidak-ada-hasil.png" />
  <StateCard name="Tambah" when="Klik + Tambah kategori" img="/screens/admin-kategori-kelas-tambah.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-kategori-kelas-edit.png" />
  <StateCard name="Error nama kosong" when="Simpan dengan nama kosong" img="/screens/admin-kategori-kelas-error-kosong.png" />
  <StateCard name="Error nama sudah dipakai" when="Nama sama dengan kategori lain" img="/screens/admin-kategori-kelas-error-dipakai.png" />
  <StateCard name="Hapus" when="Kategori tanpa kelas" img="/screens/admin-kategori-kelas-hapus.png" />
  <StateCard name="Hapus, masih dipakai" when="Kategori masih dipakai kelas" img="/screens/admin-kategori-kelas-hapus-dipakai.png" />
</StateGrid>

Tidak ada hasil memakai [pola umum admin](/pengenalan/design-system#tidak-ada-hasil).

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah kategori / Edit | Modal terbuka, tetap di daftar |
| Klik Simpan / Batal | Modal tutup |
| Klik Hapus | Modal konfirmasi |

## Pesan error

| Kasus | Pesan |
|---|---|
| Nama kosong | Nama kategori wajib diisi. |
| Lebih dari 30 karakter | Maksimal 30 karakter. |
| Nama sudah ada | Nama kategori sudah dipakai. |

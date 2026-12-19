# Mentor

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-kelas.figcraft" />

<p class="lead">Daftar orang yang membuat konten MCB. Dipakai sebagai <strong>mentor</strong> di Kelas dan <strong>author</strong> di Artikel.</p>

Mentor punya **menu sendiri tepat di bawah Dashboard**, karena dipakai di dua modul dan harus diisi sebelum membuat kelas. Menu lama *Kelas › Author* dihapus.

```
Dashboard
Mentor        ← baru
Kelas      › Kelas, Kategori
...
```

| Dipakai di | Isian | Tampil di customer |
|---|---|---|
| [Form Kelas](/kelas/admin-kelas) | Mentor (wajib, 1 per kelas) | Nama dan foto di detail kelas |
| [Form Artikel](/konten/admin-artikel) | Author (wajib) | Nama di meta artikel |

## Daftar mentor

| Bagian | Aturan |
|---|---|
| Toolbar | Cari nama, tombol **+ Tambah mentor** |
| Kolom | Foto + Nama, Kelas (jumlah), Artikel (jumlah), Edit / Hapus |
| Urutan | Abjad nama |

## Isian (modal)

| Isian | Wajib | Aturan |
|---|---|---|
| Foto | Tidak | JPG / PNG, rasio 1:1, maks. 1 MB. Kosong = avatar inisial |
| Nama mentor | Ya | Maks. 40 karakter |
| Instagram, TikTok, YouTube | Tidak | Link lengkap (https://…) |

Tombol: **Simpan mentor** (tambah) / **Simpan** (edit). Pakai modal karena isiannya sedikit, sama dengan Kategori.

## User Interface

<StateGrid>
  <StateCard name="Daftar mentor" when="mcb-admin-kelas · Mentor" img="/screens/admin-mentor.png" />
  <StateCard name="Tambah mentor" when="mcb-admin-kelas · Mentor" img="/screens/admin-mentor-tambah.png" />
</StateGrid>

## Activity diagram

Alur tambah / edit mentor dan hapus mentor.

<DrawioViewer src="/diagram/mentor-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-mentor.png" />
  <StateCard name="Belum ada mentor" when="Belum ada data" img="/screens/admin-mentor-kosong.png" />
  <StateCard name="Tidak ada hasil" when="Cari tidak ketemu" img="/screens/admin-mentor-tidak-ada-hasil.png" />
  <StateCard name="Tambah" when="Klik + Tambah mentor" img="/screens/admin-mentor-tambah.png" />
  <StateCard name="Error isian" when="Simpan dengan nama kosong" img="/screens/admin-mentor-error.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-mentor-edit.png" />
  <StateCard name="Hapus" when="Mentor tanpa kelas & artikel" img="/screens/admin-mentor-hapus.png" />
  <StateCard name="Hapus ditolak" when="Mentor masih dipakai kelas / artikel" img="/screens/admin-mentor-hapus-ditolak.png" />
</StateGrid>

Tidak ada hasil memakai [pola umum admin](/pengenalan/design-system#tidak-ada-hasil).

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah mentor / Edit | Modal terbuka, tetap di daftar |
| Klik Simpan | Modal tutup, toast "Mentor ditambahkan" / "Mentor diperbarui" |
| Klik Batal | Modal tutup |
| Klik Hapus | Modal konfirmasi, lalu toast "Mentor dihapus" |

## Pesan error

| Kasus | Pesan |
|---|---|
| Nama kosong | Nama mentor wajib diisi. |
| Link sosmed bukan URL | Masukkan link yang valid. |

## Edge case

| Kasus | Penanganan |
|---|---|
| Hapus mentor yang masih dipakai | Ditolak: "Mentor tidak bisa dihapus". Ganti mentor di kelas / artikel itu dulu |
| Ganti nama / foto | Otomatis berubah di semua kelas dan artikel |
| Belum ada mentor saat buat kelas / artikel | Dropdown kosong + link "Tambah mentor dulu" |

# Kelas

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-kelas.figcraft" />

<p class="lead">Admin membuat kelas dan mengisi materinya di satu halaman. Satu kelas berisi beberapa materi berurutan. Tiap materi berisi video, teks, atau keduanya, plus lampiran.</p>

## Struktur konten

```
Kategori  →  Kelas  →  Materi (berurutan)
Shooting     Recoil Control M416   1. Pegangan & posisi jari   [Video]
                                   2. Pola recoil M416         [Video + Teks]
                                   3. Latihan training ground  [Video]
                                   4. Rangkuman & cheat sheet  [Teks + Lampiran]
```

| Data | Isi | Catatan |
|---|---|---|
| **Kategori** | Jenis skill: Shooting, Movement, Rotasi & Zona, Strategi Tim, Setting & Device | Opsional. Terpisah dari kategori artikel. Diatur di [Kategori kelas](/kelas/admin-kategori-kelas) |
| **Kelas** | Judul, kategori, mentor, deskripsi, thumbnail, status | Pengganti menu *Modul* lama. Tanpa tingkat |
| **Materi** | Judul, video, teks, lampiran, preview gratis | Wajib ada video **atau** teks. Pengganti menu *Video* dan *Artikel langganan* lama |

Satu kelas punya **1 mentor**, diambil dari menu [Mentor](/mentor/admin-mentor). Kelas dibuka lewat paket langganan, diatur di [Paket › Akses kelas](/langganan/admin-paket#akses-kelas).

::: tip Progres belajar
Materi video otomatis selesai saat ditonton ±90%. Semua materi punya tombol **Tandai selesai**. Progres kelas = materi selesai ÷ total materi.
:::

::: info Menu admin berubah
Grup Kelas sekarang: **Kelas, Kategori**. Menu *Video* dihapus (video diunggah lewat materi). Menu *Author* pindah jadi **[Mentor](/mentor/admin-mentor)** di bawah Dashboard.
:::

## Daftar kelas

| Bagian | Aturan |
|---|---|
| Toolbar | Cari judul, filter Kategori dan Status, tombol **+ Tambah kelas** |
| Kolom | Kelas (thumbnail + judul), Kategori, Mentor, Materi, Tanggal terbit, Status, Edit / Hapus |
| Tanggal terbit | Terbit: tanggal tayang. Terjadwal: tanggal + jam jadwal. Draft: — |
| Kategori kosong | Tampil — |
| Status | Badge hijau **Terbit**, biru **Terjadwal**, abu-abu **Draft** |
| Urutan | Terbaru di atas |

## Form kelas

Halaman 2 kolom, sama dengan form Artikel. Tiap bagian berupa [card dengan header](/pengenalan/design-system#card-form):

- **Kiri:** card **Informasi kelas** (Judul, lalu Kategori + Mentor sebaris, lalu Deskripsi), lalu card **Materi**.
- **Kanan:** card **Thumbnail**, lalu card **Status** berisi pilihan status dan tombol Batal / Simpan.

| Isian | Wajib | Aturan |
|---|---|---|
| Judul kelas | Ya | Maks. 100 karakter |
| Kategori | Tidak | Kosong = kelas hanya muncul di filter "Semua" |
| Mentor | Ya | Pilih 1 dari menu Mentor |
| Deskripsi | Tidak | Teks biasa |
| Thumbnail | Ya | Rasio 16:9, JPG / PNG, maks. 2 MB |
| Status | Ya | Draft (default) / Terbit / Terjadwal |
| Materi | Ya, kalau Terbit / Terjadwal | Minimal 1 materi. Urutan diatur dengan seret ⋮⋮ |

Isian wajib ditandai bintang merah **\***. Form Tambah mulai kosong (placeholder abu-abu, "Belum ada materi"). Form Edit terisi data kelas, dengan badge status di sebelah judul.

## Status kelas

Sama dengan [status Artikel](/konten/admin-artikel#status-artikel).

| Status | Arti | Tampil di katalog | Tombol |
|---|---|---|---|
| Draft | Masih disiapkan | Tidak | Simpan draft |
| Terbit | Sudah tayang | Ya | Terbitkan |
| Terjadwal | Menunggu tanggal & jam terbit | Otomatis tampil saat waktunya tiba | Jadwalkan |

Status Terjadwal memunculkan isian **Tanggal & jam terbit \*** (WIB). Isian dan kalendernya sama dengan Artikel, lihat [Pilih jadwal](/konten/admin-artikel#pilih-jadwal).

## Materi (modal)

| Isian | Wajib | Aturan |
|---|---|---|
| Judul materi | Ya | Maks. 100 karakter |
| Video | Salah satu video / teks | 1 video per materi. MP4, maks. 500 MB, diunggah ke server MCB |
| Teks | Salah satu video / teks | Editor dengan toolbar sama seperti Artikel |
| Lampiran | Tidak | Maks. 5 file, PDF / JPG / PNG, 10 MB per file |
| Preview gratis | Tidak | Switch. On = materi bisa dibuka tanpa langganan. Boleh lebih dari 1 materi per kelas, tanpa batas |

- Klik **Edit** di materi membuka modal yang sama, judul "Edit materi", tombol **Simpan**.
- Saat video diunggah: progress bar + persen dan tombol Batal. Simpan materi nonaktif sampai upload selesai.
- Upload gagal: baris video merah dengan **Pilih ulang** / **Hapus**.

## User Interface

<StateGrid>
  <StateCard name="Daftar kelas" when="mcb-admin-kelas · Kelas" img="/screens/admin-kelas.png" />
  <StateCard name="Tambah kelas" when="mcb-admin-kelas · Kelas" img="/screens/admin-kelas-form.png" />
  <StateCard name="Edit kelas" when="mcb-admin-kelas · Kelas" img="/screens/admin-kelas-edit.png" />
  <StateCard name="Pilih jadwal" when="mcb-admin-kelas · Kelas" img="/screens/admin-kelas-pilih-jadwal.png" />
  <StateCard name="Tambah materi" when="mcb-admin-kelas · Kelas" img="/screens/admin-materi.png" />
</StateGrid>

## Activity diagram

Alur tambah / edit kelas (materi, upload video, status Terjadwal) dan hapus kelas.

<DrawioViewer src="/diagram/kelas-admin.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar kelas**

<StateGrid>
  <StateCard name="1.1 Daftar" when="Menu Kelas" img="/screens/admin-kelas.png" />
  <StateCard name="1.2 Belum ada kelas" when="Belum ada data" img="/screens/admin-kelas-kosong.png" />
  <StateCard name="1.3 Tidak ada hasil" when="Cari / filter tidak ketemu" img="/screens/admin-tidak-ada-hasil.png" />
</StateGrid>

1.3 memakai [pola umum admin](/pengenalan/design-system#tidak-ada-hasil).

**2. Tambah & edit kelas**

<StateGrid>
  <StateCard name="2.1 Tambah kelas" when="Klik + Tambah kelas" img="/screens/admin-kelas-form.png" />
  <StateCard name="2.2 Terjadwal" when="Pilih status Terjadwal" img="/screens/admin-kelas-terjadwal.png" />
  <StateCard name="2.3 Pilih jadwal" when="Klik isian tanggal & jam" img="/screens/admin-kelas-pilih-jadwal.png" />
  <StateCard name="2.4 Error isian" when="Klik simpan, ada isian salah" img="/screens/admin-kelas-error.png" />
  <StateCard name="2.5 Edit kelas" when="Klik Edit" img="/screens/admin-kelas-edit.png" />
</StateGrid>

**3. Materi**

<StateGrid>
  <StateCard name="3.1 Tambah materi" when="Klik + Tambah materi" img="/screens/admin-materi.png" />
  <StateCard name="3.2 Materi terisi" when="Video, teks, lampiran diisi" img="/screens/admin-materi-terisi.png" />
  <StateCard name="3.3 Error isian" when="Klik Simpan materi, ada isian salah" img="/screens/admin-materi-error.png" />
  <StateCard name="3.4 Upload video" when="Video sedang diunggah" img="/screens/admin-materi-upload.png" />
  <StateCard name="3.5 Upload gagal" when="Bukan MP4, lebih dari 500 MB, atau koneksi putus" img="/screens/admin-materi-upload-gagal.png" />
  <StateCard name="3.6 Edit materi" when="Klik Edit di materi" img="/screens/admin-materi-edit.png" />
  <StateCard name="3.7 Hapus materi" when="Klik Hapus di materi" img="/screens/admin-materi-hapus.png" />
</StateGrid>

**4. Hapus kelas**

<StateGrid>
  <StateCard name="4.1 Hapus kelas" when="Klik Hapus, kelas belum dipelajari" img="/screens/admin-kelas-hapus.png" />
  <StateCard name="4.2 Hapus, sedang dipelajari" when="Klik Hapus, kelas sedang dipelajari member" img="/screens/admin-kelas-hapus-dipelajari.png" />
  <StateCard name="4.3 Berhasil" when="Simpan / hapus berhasil" img="/screens/admin-kelas-berhasil.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah kelas | Ke form "Tambah kelas" |
| Klik Edit | Ke form "Edit kelas" |
| Klik Simpan draft / Terbitkan / Jadwalkan, isian benar | Kembali ke daftar, toast "Kelas berhasil ditambahkan" / "Kelas diterbitkan" / "Kelas dijadwalkan" |
| Klik Simpan di form Edit | Kembali ke daftar, toast "Kelas berhasil diperbarui" |
| Klik Batal atau panah kembali | Kembali ke daftar, tidak ada yang disimpan |
| Klik + Tambah materi / Edit materi | Modal materi terbuka |
| Klik Hapus materi | Materi hilang dari daftar, nomor urut menyesuaikan |
| Klik Hapus kelas | Modal konfirmasi (4.1), atau modal peringatan kalau kelas sedang dipelajari (4.2) |
| Konfirmasi hapus | Kelas terhapus, toast "Kelas berhasil dihapus" |

## Pesan error

Isian salah diberi garis merah dan pesan merah di bawahnya.

| Isian | Kasus | Pesan |
|---|---|---|
| Judul kelas | Kosong | Judul kelas wajib diisi. |
| Judul kelas | Lebih dari 100 karakter | Judul kelas maks. 100 karakter. |
| Mentor | Belum dipilih | Pilih mentor. |
| Thumbnail | Kosong | Thumbnail wajib diunggah. |
| Thumbnail | Bukan JPG / PNG, atau lebih dari 2 MB | Thumbnail harus JPG atau PNG, maks. 2 MB. |
| Materi | Terbit / Terjadwal tanpa materi | Tambah minimal 1 materi sebelum kelas terbit. |
| Tanggal & jam terbit | Kosong | Isi tanggal dan jam terbit. |
| Tanggal & jam terbit | Sudah lewat | Jadwal harus setelah waktu sekarang. |
| Judul materi | Kosong | Judul materi wajib diisi. |
| Video & teks materi | Dua-duanya kosong | Isi video atau teks dulu, minimal salah satu. (kotak info jadi merah) |
| Video materi | Bukan MP4 / lebih dari 500 MB | Video harus MP4, maks. 500 MB. |

## Edge case

| Kasus | Penanganan |
|---|---|
| Simpan materi tanpa video dan teks | Tombol tetap aktif, klik memunculkan pesan error (3.3) |
| Modal materi ditutup saat upload | Upload dibatalkan, video tidak tersimpan |
| Hapus kelas yang sedang dipelajari member | Boleh, karena member mengakses lewat langganan, bukan membeli per kelas. Modal menampilkan jumlah member dan saran ubah ke Draft. Progres member ikut hilang |
| Hapus kelas | Semua materinya ikut terhapus. Data masih bisa dipulihkan |
| Hapus kategori yang masih dipakai | Boleh, kelasnya jadi tanpa kategori |
| Hapus mentor yang masih dipakai | Ditolak, lihat [Mentor](/mentor/admin-mentor) |
| Ubah urutan materi | Progres member tetap, hanya urutan tampil yang berubah |
| Lampiran sudah 5 file | Tombol + Tambah file hilang |


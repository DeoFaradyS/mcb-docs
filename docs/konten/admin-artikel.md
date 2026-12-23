# Artikel (admin)

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-konten.figcraft" />

<p class="lead">Admin menambah, mengubah, dan menghapus artikel. Hanya artikel berstatus Terbit yang tampil di halaman Artikel customer.</p>

Tampilan di customer: [Artikel](/konten/artikel).

## User Interface

<StateGrid>
  <StateCard name="Daftar artikel" when="mcb-admin-konten · Artikel" img="/screens/admin-artikel.png" />
  <StateCard name="Tambah artikel" when="mcb-admin-konten · Artikel" img="/screens/admin-artikel-tambah.png" />
</StateGrid>

## Daftar artikel

| Bagian | Aturan |
|---|---|
| Toolbar | Kolom cari di kiri, tombol + Tambah artikel di kanan (sama seperti Kategori) |
| Kolom | Gambar, Judul, Kategori, Author, Tanggal terbit, Status, Edit / Hapus |
| Tanggal terbit | Terbit: tanggal tayang. Terjadwal: tanggal + jam jadwal. Draft: — |
| Status | Badge hijau **Terbit**, biru **Terjadwal**, abu-abu **Draft** |
| Cari | Berdasarkan judul |
| Urutkan | Klik judul kolom Judul, Kategori, Author, atau Tanggal terbit. Default: terbaru di atas |
| Halaman | 10 artikel per halaman |

## Isian

Tambah dan edit di halaman form (bukan modal). Isian wajib ditandai bintang merah **\***.

Layout ikut pola CMS (WordPress, Shopify), tiap bagian berupa [card dengan header](/pengenalan/design-system#card-form). Kolom kiri lebar: card **Informasi artikel** berisi Judul, Kategori + Author (satu baris), dan Konten. Kolom kanan sempit: card **Gambar sampul**, lalu card **Status** berisi pilihan status. Tombol **Batal** dan simpan ada di bawah kedua kolom, rata kanan.

| Isian | Wajib? | Aturan |
|---|---|---|
| Judul | Ya | Maks. 100 karakter |
| Kategori | Tidak | Pilih 1 dari dropdown. Isinya dari [Kategori artikel](/konten/admin-kategori-artikel) yang Tampil on. Kosong = Tanpa kategori |
| Author | Ya | Pilih 1 dari dropdown. Isinya dari menu [Mentor](/mentor/admin-mentor) |
| Konten | Ya | Editor: tebal, miring, garis bawah, coret, link, daftar bernomor, daftar poin, kode |
| Status | Ya | Radio 3 pilihan, default **Draft**. Lihat [Status artikel](#status-artikel) |
| Tanggal & jam terbit | Ya, kalau Terjadwal | Muncul hanya saat status Terjadwal. Satu isian dengan ikon kalender, contoh "19 Des 2026, 12:00 WIB". Lihat [Pilih jadwal](#pilih-jadwal) |
| Gambar sampul | Ya | Rasio 16:9, JPG / PNG, maks. 2 MB. Dipakai untuk sampul dan thumbnail kartu |

Tombol simpan ikut status: **Simpan draft**, **Terbitkan**, atau **Jadwalkan**. Di form Edit tombolnya **Simpan**, dan badge status tampil di sebelah judul halaman.

Ringkasan di kartu artikel dan slug URL dibuat otomatis (dari awal konten dan dari judul), tanpa field.

Semua artikel gratis dan publik. Tidak ada artikel khusus member.

## Status artikel

| Status | Arti | Tampil di customer? |
|---|---|---|
| Draft | Masih ditulis. Tidak pernah berubah sendiri | Tidak |
| Terjadwal | Siap, menunggu tanggal & jam terbit | Belum. Otomatis jadi **Terbit** saat jamnya tiba |
| Terbit | Sudah tayang | Ya |

Alur: Draft → Terjadwal (opsional) → Terbit. Admin juga bisa langsung pilih Terbit.

### Pilih jadwal

Klik isian tanggal & jam membuka **datepicker Preline** (popover di atas isian). Dipakai sama di Artikel dan [Kelas](/kelas/admin-kelas#status-kelas).

| Bagian | Aturan |
|---|---|
| Header | Nama bulan + tahun, panah ‹ › ganti bulan |
| Kalender | Senin di kiri. Tanggal sebelum hari ini abu-abu dan tidak bisa dipilih. Hari ini teks biru, tanggal terpilih lingkaran biru |
| Jam | Dua select: jam (00–23) dan menit (00, 15, 30, 45), zona WIB |
| Tombol | **Batal** tutup tanpa ubah. **Terapkan** isi nilai ke isian lalu tutup |
| Klik di luar popover | Tutup, sama seperti Batal |

Saat jadwal tiba, artikel Terjadwal otomatis jadi Terbit. Tanggal terbitnya sama dengan jadwal itu.

## Activity diagram

<DrawioViewer src="/diagram/artikel-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-artikel.png" />
  <StateCard name="Tambah" when="Klik + Tambah artikel" img="/screens/admin-artikel-tambah.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-artikel-edit.png" />
  <StateCard name="Error isian" when="Klik Simpan, ada isian salah" img="/screens/admin-artikel-error.png" />
  <StateCard name="Terjadwal" when="Pilih status Terjadwal" img="/screens/admin-artikel-terjadwal.png" />
  <StateCard name="Pilih jadwal" when="Klik isian tanggal & jam" img="/screens/admin-artikel-pilih-jadwal.png" />
  <StateCard name="Konfirmasi hapus" when="Klik Hapus" img="/screens/admin-artikel-hapus.png" />
  <StateCard name="Berhasil" when="Simpan / hapus berhasil" img="/screens/admin-artikel-berhasil.png" />
  <StateCard name="Belum ada artikel" when="Belum ada data" img="/screens/admin-artikel-kosong.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah artikel | Ke form "Tambah artikel" |
| Klik Edit | Ke form "Edit artikel", isian sudah terisi. Gambar lama tampil, bisa diganti lewat "Ganti gambar" |
| Klik Simpan draft / Terbitkan / Jadwalkan, isian benar | Kembali ke daftar, toast "Draft disimpan" / "Artikel diterbitkan" / "Artikel dijadwalkan" |
| Klik Simpan di form Edit | Kembali ke daftar, toast "Artikel berhasil diperbarui" |
| Klik Batal atau panah kembali | Kembali ke daftar, tidak ada yang disimpan |
| Klik Hapus artikel di modal konfirmasi | Artikel terhapus, toast "Artikel berhasil dihapus" |

## Pesan error

Isian salah diberi garis merah dan pesan merah di bawahnya (gaya Preline).

| Isian | Kasus | Pesan |
|---|---|---|
| Gambar | Kosong | Gambar wajib diunggah. |
| Gambar | Bukan JPG / PNG, atau lebih dari 2 MB | Gambar harus JPG atau PNG, maks. 2 MB. |
| Judul | Kosong | Judul wajib diisi. |
| Judul | Lebih dari 100 karakter | Judul maks. 100 karakter. |
| Author | Belum dipilih | Pilih author. |
| Konten | Kosong | Konten wajib diisi. |
| Tanggal & jam terbit | Kosong (status Terjadwal) | Isi tanggal dan jam terbit. |
| Tanggal & jam terbit | Sudah lewat | Jadwal harus setelah waktu sekarang. |

## Edge case

| Kasus | Penanganan |
|---|---|
| Artikel tanpa kategori | Tetap tampil di customer, hanya di chip "Semua" |
| Artikel Draft / Terjadwal dibuka lewat link | Halaman "Artikel tidak ditemukan" |
| Artikel Terjadwal diubah ke Draft | Jadwal batal, artikel tidak terbit |
| Artikel Terjadwal diubah ke Terbit | Langsung terbit saat disimpan |
| Hapus artikel | Permanen. Link lama di customer jadi halaman "Artikel tidak ditemukan" |
| Belum ada artikel | Empty state di dalam tabel (pola sama dengan Kategori): ikon, judul "Belum ada artikel", keterangan singkat, dan tombol + Tambah artikel |
| Kategori tidak punya artikel lagi | Chip kategori itu tidak tampil di halaman customer |

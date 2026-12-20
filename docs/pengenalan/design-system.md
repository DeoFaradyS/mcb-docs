# Design system

<p class="lead">MCB memakai dua design system: satu untuk semua yang dilihat customer, satu untuk panel admin.</p>

| | MCB | Preline |
|---|---|---|
| **Dipakai di** | Landing + semua halaman customer | Panel admin |
| **File FigCraft** | `mcb-customer.figcraft` | `mcb-admin-<modul>.figcraft` (satu file per modul; komponen di `mcb-admin-umum`) |
| **Tampilan** | Gelap, aksen kuning, judul Chakra Petch, teks Inter | Terang, aksen biru, Inter |
| **Komponen** | Button, Input, Alert, Badge, Card, Navigation, dll. di file | Dari [Preline UI](https://preline.co) (template CMS) |

## Aturan

- Halaman customer **selalu** pakai komponen MCB.
- Halaman admin **selalu** pakai pola Preline. Komponen baru diambil dari frame admin yang sudah ada.
- Jangan campur komponen dua design system dalam satu halaman.
- Logo dan nama **Class Microboy** sama di keduanya.

## Pola umum admin

Berlaku di **semua tabel dan form admin** (Kelas, Kategori, Mentor, Artikel, Produk, Paket, dll.). Tidak perlu digambar ulang per halaman.

### Card form

Semua halaman form admin (tambah / edit) menyusun isian dalam **card Preline dengan header**, sama dengan modul Toko.

| Bagian | Aturan |
|---|---|
| Card | Putih, sudut 12 px, garis tepi abu-abu (#E5E7EB) |
| Header | Judul card (16 px, tebal), garis bawah abu-abu. Padding 14 / 20 px |
| Body | Isian, jarak antar isian 16 px. Padding 20 px |
| Judul card | Kata lengkap dan jelas: **Informasi kelas**, **Informasi artikel**, **Informasi paket**, Akses kelas, Gambar sampul, Thumbnail, Materi, Status. Bukan "Info" atau "Data" |
| Isian wajib di judul | Bintang merah ikut di judul card kalau card hanya berisi satu isian (mis. Gambar sampul **\***) |
| Tombol Batal / Simpan | Di card Status, kolom kanan |
| Input di dalam frame | Frame pembungkus input (baris, grid) jangan clip konten, karena garis input Preline ada di luar kotak dan akan terpotong |

Sudah dipakai di form Kelas (+ modal materi), Artikel, Paket, dan Toko.

### Tidak ada hasil

Muncul saat pencarian atau filter tidak menemukan data. Desainnya sama di semua halaman, hanya teks dan tombol yang menyesuaikan toolbar.

<StateGrid>
  <StateCard name="Ada filter" when="Halaman punya cari + filter" img="/screens/admin-tidak-ada-hasil.png" />
  <StateCard name="Cari saja" when="Halaman cuma punya kolom cari" img="/screens/admin-tidak-ada-hasil-cari.png" />
</StateGrid>

| Bagian | Ada filter | Cari saja |
|---|---|---|
| Ikon | `search-x` (Lucide) | sama |
| Judul | Tidak ada hasil | sama |
| Keterangan | Coba kata kunci lain atau hapus filter. | Coba kata kunci lain. |
| Tombol (putih) | **Hapus filter**: kosongkan cari + semua filter kembali ke "Semua" | **Hapus pencarian**: kosongkan kolom cari |
| Toolbar | Nilai cari / filter tetap tampil. Filter aktif bergaris biru | Kata kunci tetap tampil |

Frame-nya sudah ada di halaman yang Ready to dev (dan Kelas):

| Varian | Halaman (file › frame 1.3) |
|---|---|
| Ada filter | Kelas (`mcb-admin-kelas`) |
| Cari saja | Kategori kelas, Mentor (`mcb-admin-kelas`), Artikel, Kategori artikel (`mcb-admin-konten`), Kategori produk (`mcb-admin-toko`) |

Produk, Pesanan, Paket, dan Voucher menyusul saat halamannya dibahas. Banner tidak punya cari / filter, jadi tidak perlu state ini.

::: tip Bedanya dengan "Belum ada data"
**Belum ada data** = tabel memang kosong. Ikon, judul, dan tombolnya beda per halaman (mis. "Belum ada kelas" + tombol Tambah kelas).  
**Tidak ada hasil** = data ada, tapi tidak cocok dengan cari / filter. Satu desain untuk semua.
:::

## Halaman per design system

| Design system | Halaman |
|---|---|
| MCB | [Masuk & daftar](/akun/masuk), Beranda, Kelas, Produk, Artikel, Kelas saya, Langganan, Pesanan, Profil, Keranjang, Checkout |
| Preline | [Login admin](/akun/admin-masuk), Dashboard, Kategori, Author, Video, Artikel, Paket, Member, Voucher, Transaksi, Kontak |

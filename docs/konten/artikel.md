# Artikel

<FeatureMeta :role="['Publik']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Daftar artikel dan halaman baca satu artikel. Semua artikel gratis dan bisa dibaca tanpa login.</p>

## User Interface

<StateGrid>
  <StateCard name="Daftar artikel" when="mcb-customer · Artikel" img="/screens/artikel.png" />
  <StateCard name="Detail artikel" when="mcb-customer · Artikel" img="/screens/artikel-detail.png" />
</StateGrid>

## Data dari admin

| Di customer | Diambil dari (admin Artikel) |
|---|---|
| Gambar sampul | Upload gambar. Rasio 16:9 |
| Judul | Judul |
| Badge kategori + chip filter | Kategori. Nama chip sama persis dengan kategori di admin |
| Author | Author |
| Tanggal | Tanggal upload |
| Waktu baca | Dihitung otomatis dari jumlah kata konten |
| Isi | Konten. Format yang tampil hanya yang ada di editor: tebal, miring, garis bawah, coret, link, daftar bernomor, daftar poin, kode |

Subjudul di isi artikel ditulis dengan teks tebal, karena editor admin tidak punya tombol heading.

## Daftar artikel

| Bagian | Aturan |
|---|---|
| Header | Judul "Artikel", deskripsi singkat, dan kolom cari. Tanpa breadcrumb |
| Chip kategori | Semua + kategori dari admin, urut sesuai admin. Selalu **1 baris** yang bisa digeser ke samping (seperti YouTube) |
| Urutkan | Default Terbaru |
| Kartu | Gambar, badge kategori, judul, tanggal dan waktu baca |

## Isi detail artikel

| Bagian | Aturan |
|---|---|
| Tombol kembali | Teks kecil "← Kembali ke Artikel" di paling atas (tanpa breadcrumb) |
| Badge | Kategori |
| Meta | Oleh Author · tanggal · waktu baca |
| Artikel lainnya | 3 artikel terbaru dari kategori yang sama, artikel yang sedang dibuka tidak ikut |

Kolom isi dibuat sempit (720 px) supaya enak dibaca.

## Activity diagram

<DrawioViewer src="/diagram/artikel.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/artikel.png" />
  <StateCard name="Detail artikel" when="Klik kartu artikel" img="/screens/artikel-detail.png" />
  <StateCard name="Belum ada artikel" when="Admin belum upload artikel" img="/screens/artikel-kosong.png" />
  <StateCard name="Tidak ada hasil" when="Cari / filter kategori tanpa hasil" img="/screens/artikel-tidak-ada-hasil.png" />
  <StateCard name="Artikel tidak ditemukan" when="Link salah atau artikel sudah dihapus" img="/screens/artikel-tidak-ditemukan.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik kartu artikel | Ke Detail artikel |
| Klik Kembali ke Artikel | Kembali ke Daftar artikel |
| Klik kartu di Artikel lainnya | Ke Detail artikel tersebut |
| Klik Reset pencarian | Kolom cari dikosongkan, kategori kembali ke Semua |
| Klik Kembali ke Artikel (artikel tidak ditemukan) | Ke Daftar artikel |

## Edge case

| Kasus | Penanganan |
|---|---|
| Belum ada artikel | State Belum ada artikel. Kolom cari, chip kategori, urutkan, dan pagination disembunyikan |
| Cari / filter tanpa hasil | State Tidak ada hasil: "0 artikel untuk ..." dan tombol Reset pencarian |
| Artikel tidak ditemukan / sudah dihapus | State Artikel tidak ditemukan dengan tombol Kembali ke Artikel dan 3 artikel terbaru di bawahnya |
| Kategori belum punya artikel | Chip kategori tidak ditampilkan |
| Kategori hanya punya 1 artikel | Artikel lainnya diisi artikel terbaru dari semua kategori |
| Kategori banyak (tidak muat 1 baris) | Chip tetap 1 baris, sisanya digeser. **Desktop:** fade di kanan + tombol › untuk geser; tombol ‹ muncul setelah digeser. **HP:** geser pakai jari, tanpa tombol |
| Chip terpilih ada di luar layar | Baris chip otomatis digeser sampai chip itu terlihat |
| Nama kategori panjang | Chip dan badge tetap satu baris, tidak terpotong |

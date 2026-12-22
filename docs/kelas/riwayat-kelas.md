# Riwayat kelas

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Kelas yang pernah dibuka, urut dari yang terakhir. Tombol Lanjutkan membuka materi terakhir. Tidak ada progres belajar.</p>

## User Interface

<StateGrid>
  <StateCard name="Riwayat kelas" when="mcb-customer · Riwayat kelas" img="/screens/riwayat-kelas.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kelas-riwayat.drawio" />

## State

<StateGrid>
  <StateCard name="1.1 Riwayat kelas" when="Sudah pernah membuka kelas" img="/screens/riwayat-kelas.png" />
  <StateCard name="1.2 Belum ada riwayat" when="Belum ada kelas dibuka" img="/screens/riwayat-kelas-kosong.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" img="/screens/riwayat-kelas-tidak-ditemukan.png" />
</StateGrid>

## Isi halaman

| Bagian | Isi |
|---|---|
| Lanjutkan belajar | Satu materi yang terakhir dibuka |
| Terakhir dibuka | Kartu kelas, urut dari yang terakhir dibuka. Ada cari kelas, filter Kategori dan Paket (sama dengan Katalog kelas), dan Muat lebih banyak |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Riwayat kelas | Ke Beranda, modal masuk terbuka |
| Klik Lanjutkan | Ke [Detail kelas](/kelas/detail-modul), di materi terakhir |
| Klik kartu kelas | Ke [Detail kelas](/kelas/detail-modul) |
| Klik Lihat kelas (1.2) | Ke [Katalog kelas](/kelas/katalog) |

## Edge case

| Kasus | Penanganan |
|---|---|
| Kelas jadi Draft atau dihapus | Hilang dari Riwayat kelas |
| Paket habis | Riwayat tetap tampil. Materi terkunci ditangani di Detail kelas (2.2), tidak ada state khusus di halaman ini |

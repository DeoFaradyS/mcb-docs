# Paket

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-langganan.figcraft" />

<p class="lead">Admin membuat paket langganan yang tampil di halaman <a href="/mcb-docs/langganan/paket">Langganan</a> customer. Tiap paket membuka semua kelas atau kelas tertentu saja.</p>

## Aturan langganan

| Aturan | Isi |
|---|---|
| Model | Prabayar. Bayar sekali, aktif sesuai durasi. Tidak ada perpanjangan otomatis |
| Paket aktif | 1 member = 1 paket aktif. Akses selalu dari paket aktif |
| Cancel | Tidak ada. Pembayaran tidak bisa dibatalkan atau dikembalikan |
| Upgrade / downgrade | Tidak ada. Semua perpindahan paket disebut **Ganti paket** dengan aturan yang sama |
| Ganti paket | Boleh ke paket mana saja, **lebih murah atau lebih mahal**. Bayar penuh, paket baru langsung aktif setelah pembayaran berhasil |
| Paket yang sama | Tidak bisa dibeli selama masih aktif |
| Ganti berkali-kali | Tidak dibatasi |
| Paket habis | Member boleh membeli paket apa pun |
| Sisa paket lama saat ganti | **Hangus**. Member wajib menyetujui sebelum bayar |
| Perpanjang | Tidak ada. Beli paket yang sama baru bisa setelah paket habis |
| Paket Selamanya | Pemiliknya tidak bisa ganti paket |
| Paket Tampil off | Tidak bisa dibeli. Masa aktif yang berjalan tetap sampai habis |

Contoh: member punya Paket Tahunan. Ia boleh ganti ke Paket Bulanan, sisa masa aktif Tahunan hangus.

## Daftar paket

| Bagian | Aturan |
|---|---|
| Toolbar | Cari nama paket, select **Paket rekomendasi**, tombol **+ Tambah paket** |
| Kolom | Ikon seret, Nama paket, Durasi, Akses, Harga, Member aktif, Tampil, Edit / Hapus |
| Nama paket | Paket rekomendasi diberi badge biru **Rekomendasi** |
| Durasi | "30 hari", atau "Selamanya" |
| Akses | "Semua kelas", atau jumlah kelas (mis. "3 kelas") |
| Member aktif | Otomatis: jumlah member yang paketnya masih berjalan |
| Tampil | Switch. Off = tidak muncul di halaman Langganan |
| Urutan | Seret baris. Urutan kartu di halaman Langganan ikut berubah |

## Form paket

Halaman 2 kolom, sama dengan form Kelas dan Artikel:

- **Kiri:** card **Informasi paket**, lalu card **Akses kelas**.
- **Kanan:** card **Status** berisi switch Tampilkan di halaman Langganan.
- **Bawah:** tombol **Batal** dan **Simpan**, rata kanan, di bawah kedua kolom.

| Isian | Wajib | Aturan |
|---|---|---|
| Nama paket | Ya | Maks. 40 karakter, tidak boleh sama dengan paket lain |
| Durasi + Akses kelas | — | Usulan: tolak kalau sama persis dengan paket lain |
| Durasi | Ya, kecuali Berlaku selamanya | Angka dalam hari, min. 1 |
| Berlaku selamanya | Tidak | Centang = tanpa batas waktu, Durasi nonaktif |
| Harga | Ya | Rupiah, min. 1.000 |
| Benefit | Ya | 1–6 poin, maks. 60 karakter per poin. Urutan diatur dengan seret. Tampil di kartu paket |
| Akses kelas | Ya | Semua kelas (default) / Pilih kelas |
| Tampilkan di halaman Langganan | Tidak | Default on |

Isian wajib ditandai bintang merah **\***. Form Tambah mulai kosong (placeholder abu-abu). Form Edit terisi data paket.

### Akses kelas

| Pilihan | Arti |
|---|---|
| Semua kelas | Semua kelas yang terbit, termasuk kelas baru nanti |
| Pilih kelas | Hanya kelas yang dicentang. Kelas baru tidak otomatis masuk |

Pilih kelas memunculkan: kolom cari judul kelas, daftar kelas (checkbox, thumbnail, judul, kategori · jumlah materi), teks "3 dari 12 kelas dipilih", dan link **Pilih semua**. Daftar berisi kelas Terbit.

Akses hanya diatur di sini. Form [Kelas](/kelas/admin-kelas) tidak punya isian paket.

## Paket rekomendasi

Dipilih lewat select **Paket rekomendasi** di toolbar, bukan di form paket.

| Bagian | Aturan |
|---|---|
| Pilihan | **Tidak ada**, lalu paket yang Tampil on, urut sesuai tabel |
| Jumlah | Maks. 1 paket, boleh Tidak ada |
| Simpan | Langsung tersimpan saat dipilih, tanpa tombol Simpan |
| Badge | Teks tetap **Rekomendasi**. Tampil di tabel admin, Beranda, dan halaman Langganan |

## User Interface

<StateGrid>
  <StateCard name="Daftar paket" when="mcb-admin-langganan · Paket" img="/screens/admin-paket.png" />
  <StateCard name="Edit paket" when="mcb-admin-langganan · Paket" img="/screens/admin-paket-edit.png" />
</StateGrid>

## Activity diagram

Alur tambah / edit paket (akses kelas), pilih paket rekomendasi, dan hapus paket.

<DrawioViewer src="/diagram/paket-admin.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar paket**

<StateGrid>
  <StateCard name="1.1 Daftar" when="Menu Paket" img="/screens/admin-paket.png" />
  <StateCard name="1.2 Belum ada paket" when="Belum ada data" img="/screens/admin-paket-kosong.png" />
  <StateCard name="1.3 Pilih paket rekomendasi" when="Klik select Paket rekomendasi" img="/screens/admin-paket-rekomendasi.png" />
</StateGrid>

**2. Tambah & edit paket**

<StateGrid>
  <StateCard name="2.1 Tambah paket" when="Klik + Tambah paket" img="/screens/admin-paket-tambah.png" />
  <StateCard name="2.2 Error isian" when="Klik Simpan, ada isian salah" img="/screens/admin-paket-error.png" />
  <StateCard name="2.3 Edit paket" when="Klik Edit" img="/screens/admin-paket-edit.png" />
</StateGrid>

**3. Hapus paket**

<StateGrid>
  <StateCard name="3.1 Hapus paket" when="Klik Hapus, paket belum pernah dibeli" img="/screens/admin-paket-hapus.png" />
  <StateCard name="3.2 Hapus ditolak" when="Klik Hapus, paket pernah / masih dipakai member" img="/screens/admin-paket-hapus-ditolak.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik + Tambah paket | Ke form "Tambah paket" |
| Klik Edit | Ke form "Edit paket" |
| Klik Simpan, isian benar | Kembali ke daftar, toast "Paket berhasil ditambahkan" / "Paket berhasil diperbarui" |
| Klik Batal atau panah kembali | Kembali ke daftar, tidak ada yang disimpan |
| Pilih paket di select Paket rekomendasi | Tetap di daftar, badge pindah, toast "Paket Tahunan jadi paket rekomendasi" |
| Pilih Tidak ada | Tetap di daftar, badge hilang, toast "Tidak ada paket rekomendasi" |
| Klik Hapus | Modal konfirmasi (3.1), atau modal ditolak (3.2) |
| Konfirmasi hapus | Paket terhapus, toast "Paket berhasil dihapus" |

## Pesan error

Isian salah diberi garis merah dan pesan merah di bawahnya.

| Isian | Kasus | Pesan |
|---|---|---|
| Nama paket | Kosong | Nama paket wajib diisi. |
| Nama paket | Sama dengan paket lain | Nama paket sudah dipakai. |
| Durasi | Kosong, tidak dicentang selamanya | Durasi wajib diisi. |
| Harga | Kosong | Harga wajib diisi. |
| Benefit | Semua kosong | Isi minimal 1 benefit. |
| Akses kelas | Pilih kelas, belum ada yang dicentang | Pilih minimal 1 kelas. |

## Edge case

| Kasus | Penanganan |
|---|---|
| Benefit sudah 6 | Tombol Tambah benefit hilang |
| Ubah harga / durasi | Berlaku untuk pembelian berikutnya. Member aktif tetap pakai masa aktif lama |
| Ubah akses kelas | Langsung berlaku untuk semua member paket ini |
| Kelas dihapus | Otomatis keluar dari paket. Paket Pilih kelas yang jadi 0 kelas tetap ada, admin pilih ulang |
| Kelas baru terbit | Masuk otomatis hanya ke paket Semua kelas |
| Materi preview gratis | Tetap bisa dibuka tanpa paket |
| Paket Tampil off | Tidak muncul di halaman Langganan. Masa aktif member yang berjalan tidak terpengaruh |
| Paket rekomendasi di-Tampil off / dihapus | Rekomendasi otomatis jadi Tidak ada |
| Semua paket Tampil off | Halaman Langganan menampilkan "Belum ada paket" |
| Hapus paket yang belum pernah dibeli | Boleh, permanen |
| Hapus paket yang pernah / masih dipakai | Ditolak: "Paket tidak bisa dihapus". Saran: matikan Tampil |


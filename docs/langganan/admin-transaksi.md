# Transaksi

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-langganan.figcraft" />

<p class="lead">Riwayat pembelian paket langganan oleh member. Admin hanya melihat, tidak bisa mengubah transaksi.</p>

Pembayaran lewat **payment gateway** (Midtrans / Xendit). Status berubah otomatis dari payment gateway. Tidak ada refund atau cancel, sesuai [aturan langganan](/langganan/admin-paket#aturan-langganan).

## Ringkasan

Dua card di atas tabel, isinya label dan angka saja. Angkanya ikut **pilih tanggal** (default Semua waktu = total sejak awal).

| Card | Isi |
|---|---|
| Pendapatan | Total nominal transaksi Berhasil |
| Transaksi berhasil | Jumlah transaksi Berhasil |

## Pilih tanggal

Tombol tanggal dan tombol **Export** ada di kanan atas, di atas card ringkasan. Pilihan tanggal berlaku untuk card ringkasan, tabel, dan Export.

| Bagian | Aturan |
|---|---|
| Tombol | Ikon kalender + pilihan aktif, mis. "Semua waktu", "7 hari terakhir", atau "1 Des – 15 Des 2026" |
| Pilihan cepat | Hari ini, 7 hari terakhir, 30 hari terakhir, Bulan ini, Semua waktu |
| Kalender | Pilih rentang: klik tanggal mulai, lalu tanggal akhir. Rentang ditandai biru muda |
| Tanggal masa depan | Abu-abu, tidak bisa dipilih. Panah bulan berikutnya nonaktif kalau sudah di bulan ini |
| Tombol | **Batal** (tutup tanpa mengubah) dan **Terapkan** |
| Bawah kiri | Rentang yang dipilih, mis. "13 Des 2026 – 19 Des 2026" |

7 hari terakhir = hari ini dan 6 hari sebelumnya.

## Daftar transaksi

| Bagian | Aturan |
|---|---|
| Kanan atas | Tombol tanggal dan tombol **Export** (CSV / PDF) |
| Toolbar | Cari (nama atau no. invoice), filter Status, filter Paket |
| Kolom | Tanggal, No. invoice, Member (nama saja, email tidak ditampilkan), Paket, Total, Status, Detail |
| Total | Harga setelah potongan voucher |
| Urutan | Terbaru di atas |
| Halaman | 10 transaksi per halaman |

| Filter | Pilihan |
|---|---|
| Status | Semua status, Berhasil, Menunggu, Gagal, Kedaluwarsa |
| Paket | Semua paket, lalu nama paket (termasuk yang Tampil off) |

Export punya 2 pilihan: **Export CSV** dan **Export PDF**. Isinya transaksi sesuai cari dan filter yang sedang aktif.

## Status transaksi

| Status | Badge | Arti |
|---|---|---|
| Berhasil | Hijau | Sudah dibayar. Paket aktif |
| Menunggu | Kuning | Member belum membayar. Masih dalam batas bayar |
| Gagal | Merah | Pembayaran ditolak payment gateway. Paket tidak aktif |
| Kedaluwarsa | Abu-abu | Lewat batas bayar. Paket tidak aktif |

## Detail transaksi (modal)

| Bagian | Isi |
|---|---|
| Atas | No. invoice dan badge status |
| Info status | Hanya untuk Menunggu dan Gagal / Kedaluwarsa: keterangan singkat (kuning / merah) |
| Info | Member (nama · email), Paket (+ durasi), Masa aktif, Metode (sesuai payment gateway, mis. QRIS, BCA VA, GoPay), Waktu bayar |
| Rincian | Harga paket, Voucher (kode + potongan, atau —), Total |
| Tombol | **Tutup**. Khusus Berhasil ada **Cetak invoice** |

| Status | Masa aktif | Baris waktu |
|---|---|---|
| Berhasil | Tanggal mulai – berakhir | Waktu bayar |
| Menunggu | "Mulai saat pembayaran berhasil" | Batas bayar |
| Gagal / Kedaluwarsa | — | Waktu transaksi |

## User Interface

<StateGrid>
  <StateCard name="Daftar transaksi" when="mcb-admin-langganan · Transaksi" img="/screens/admin-transaksi.png" />
  <StateCard name="Detail transaksi" when="mcb-admin-langganan · Transaksi" img="/screens/admin-transaksi-detail.png" />
</StateGrid>

## Cetak invoice

Tombol **Cetak invoice** hanya ada di detail transaksi Berhasil. Invoice PDF terbuka di tab baru, siap dicetak atau diunduh.

| Bagian | Isi |
|---|---|
| Kop | Nama Class Microboy, alamat dan kontak, judul INVOICE, no. invoice |
| Ditagihkan kepada | Nama dan email member |
| Info | Tanggal invoice (= tanggal bayar), status LUNAS |
| Item | Nama paket, keterangan akses kelas, durasi, harga |
| Total | Subtotal, voucher (kode + potongan, kalau ada), Total |
| Pembayaran | Metode, waktu bayar, masa aktif |
| Kaki | "Terima kasih sudah berlangganan di Class Microboy." dan "Invoice ini dibuat otomatis dan sah tanpa tanda tangan." |

Ukuran A4 tegak. Nama file: `INV-2612-0039.pdf`.

## Export

Isi file sama dengan tabel yang sedang tampil: ikut cari, filter Status, filter Paket, dan tanggal. Semua halaman ikut, bukan hanya halaman yang terlihat.

| | Export PDF | Export CSV |
|---|---|---|
| Untuk | Dicetak / dibagikan | Diolah di Excel / Google Sheets |
| Ukuran | A4 mendatar | — |
| Isi atas | Judul Laporan Transaksi, periode, filter aktif, waktu dibuat, 2 kotak ringkasan | Baris judul kolom |
| Kolom | Tanggal, No. invoice, Member, Paket, Metode, Harga, Voucher, Total, Status | `tanggal, no_invoice, nama_member, paket, metode, harga, kode_voucher, potongan, total, status` |
| Format angka | Rupiah (Rp 99.000) | Angka polos (99000), tanggal `YYYY-MM-DD HH:MM` |
| Bawah | Jumlah transaksi, nomor halaman | — |
| Nama file | `transaksi_2026-12-13_2026-12-19.pdf` | `transaksi_2026-12-13_2026-12-19.csv` |

Email member tidak ikut di Export, sama dengan tabel. Kalau tanggal Semua waktu, nama file pakai `semua-waktu`.

## Activity diagram

Alur melihat transaksi: cari / filter / tanggal, buka detail + cetak invoice, dan export.

<DrawioViewer src="/diagram/transaksi-admin.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar transaksi**

<StateGrid>
  <StateCard name="1.1 Daftar" when="Menu Transaksi" img="/screens/admin-transaksi.png" />
  <StateCard name="1.2 Belum ada transaksi" when="Belum ada member yang membeli paket" img="/screens/admin-transaksi-kosong.png" />
  <StateCard name="1.3 Tidak ada hasil" when="Cari / filter tidak ketemu" img="/screens/admin-transaksi-tidak-ada-hasil.png" />
  <StateCard name="1.4 Filter status" when="Klik Semua status" img="/screens/admin-transaksi-filter-status.png" />
  <StateCard name="1.5 Filter paket" when="Klik Semua paket" img="/screens/admin-transaksi-filter-paket.png" />
  <StateCard name="1.6 Pilih tanggal" when="Klik tombol tanggal" img="/screens/admin-transaksi-pilih-tanggal.png" />
  <StateCard name="1.7 Export" when="Klik Export" img="/screens/admin-transaksi-export.png" />
</StateGrid>

1.3 memakai [pola umum admin](/pengenalan/design-system#tidak-ada-hasil), varian ada filter.

**2. Detail transaksi**

<StateGrid>
  <StateCard name="2.1 Detail berhasil" when="Klik Detail, transaksi Berhasil" img="/screens/admin-transaksi-detail.png" />
  <StateCard name="2.2 Detail menunggu" when="Klik Detail, transaksi Menunggu" img="/screens/admin-transaksi-detail-menunggu.png" />
  <StateCard name="2.3 Detail gagal" when="Klik Detail, transaksi Gagal / Kedaluwarsa" img="/screens/admin-transaksi-detail-gagal.png" />
</StateGrid>

**3. Cetak & export**

<StateGrid>
  <StateCard name="3.1 Invoice PDF" when="Klik Cetak invoice" img="/screens/admin-transaksi-invoice.png" />
  <StateCard name="3.2 Export PDF" when="Klik Export → Export PDF" img="/screens/admin-transaksi-export-pdf.png" />
  <StateCard name="3.3 Export CSV" when="Klik Export → Export CSV" img="/screens/admin-transaksi-export-csv.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik Detail | Modal detail terbuka, tetap di daftar |
| Klik Tutup / ikon x / di luar modal | Modal tutup |
| Klik Cetak invoice | Invoice PDF terbuka di tab baru, siap dicetak atau diunduh |
| Ubah cari / filter Status / Paket | Tabel dan info "Menampilkan …" ikut berubah. Card ringkasan tidak berubah |
| Terapkan tanggal | Card ringkasan dan tabel ikut rentang tanggal. Label tombol berganti sesuai pilihan |
| Klik Export CSV / Export PDF | File terunduh, toast "File sedang diunduh" |
| Klik Hapus filter (1.3) | Cari dikosongkan, filter Status dan Paket kembali ke "Semua". Tanggal tidak berubah |

## Edge case

| Kasus | Penanganan |
|---|---|
| Menunggu lewat batas bayar | Otomatis jadi Kedaluwarsa |
| Member bayar setelah Gagal / Kedaluwarsa | Tidak bisa. Member membuat transaksi baru, muncul sebagai baris baru |
| Ganti paket berhasil | Paket baru langsung aktif. Sisa paket lama [hangus](/langganan/admin-paket#aturan-langganan) |
| Voucher potongan 100% | Total Rp 0, status langsung Berhasil, Metode "Voucher" |
| Paket dihapus / Tampil off | Transaksi lama tetap tampil dengan nama paket saat dibeli |
| Member menghapus akun | Transaksi tetap ada, nama tetap tampil |
| Belum ada transaksi di rentang waktu | Card ringkasan menampilkan Rp 0 dan 0 |

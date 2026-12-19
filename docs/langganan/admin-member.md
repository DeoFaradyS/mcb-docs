# Member

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-langganan.figcraft" />

<p class="lead">Daftar customer yang sudah mendaftar, lengkap dengan paket dan status akunnya. Admin bisa melihat detail member dan menonaktifkan akun.</p>

Member daftar dan masuk dengan akun Google. Paket didapat dari beli sendiri atau pakai voucher. Admin hanya melihat paket member, tidak bisa memberi atau mengubahnya. Aturan paket mengikuti [aturan langganan](/langganan/admin-paket#aturan-langganan).

## Ringkasan

Tiga card di atas tabel, isinya label dan angka saja. Angkanya ikut **pilih tanggal** (berdasarkan tanggal bergabung). Default Semua waktu = semua member.

| Card | Isi |
|---|---|
| Total member | Jumlah member yang bergabung di rentang tanggal |
| Langganan aktif | Dari jumlah itu, yang paketnya masih berjalan hari ini |
| Akun nonaktif | Dari jumlah itu, yang akunnya dinonaktifkan admin |

## Pilih tanggal & export

Tombol tanggal dan tombol **Export** ada di kanan atas, sama dengan [Transaksi](/langganan/admin-transaksi#pilih-tanggal).

| Bagian | Aturan |
|---|---|
| Pilih tanggal | Pilihan cepat (Hari ini, 7 hari terakhir, 30 hari terakhir, Bulan ini, Semua waktu) + kalender rentang. Tanggal masa depan tidak bisa dipilih. Menyaring member berdasarkan tanggal **bergabung** |
| Export | Export CSV / Export PDF. Isinya member sesuai cari, filter, dan tanggal yang aktif, semua halaman |
| Kolom export | Nama, email, paket, berlaku sampai, bergabung, status |
| Nama file | `member_2026-12-13_2026-12-19.csv` / `.pdf`. Semua waktu: `member_semua-waktu` |

Tabel tidak menampilkan email, tapi file export memuatnya karena dipakai admin untuk menghubungi member.

## Daftar member

| Bagian | Aturan |
|---|---|
| Kanan atas | Tombol tanggal dan tombol **Export** (CSV / PDF) |
| Toolbar | Cari (nama atau email), filter Status, filter Paket |
| Kolom | No, Nama, Paket, Berlaku sampai, Status, Detail |
| No | Nomor urut, lanjut antarhalaman (halaman 2 mulai dari 11) |
| Nama | Nama saja, email tidak ditampilkan |
| Paket / Berlaku sampai | Paket yang sedang atau terakhir dipakai. Paket Seumur Hidup = "Selamanya". Belum pernah punya paket = — |
| Urutan | Terbaru bergabung di atas |
| Halaman | 10 member per halaman |

| Filter | Pilihan |
|---|---|
| Status | Semua status, Aktif, Nonaktif |
| Paket | Semua paket, lalu nama paket |

### Status

Status adalah status **akun**, bukan status paket.

| Status | Badge | Arti |
|---|---|---|
| Aktif | Hijau | Akun bisa dipakai masuk |
| Nonaktif | Merah | Akun dinonaktifkan admin, tidak bisa masuk |

Paket yang sudah berakhir terlihat dari tanggal di kolom Berlaku sampai.

## Detail member

Halaman 1 kolom, dibuka dari tombol Detail. Judul header **Member**, judul halaman **Detail member** dengan panah kembali.

| Card | Isi |
|---|---|
| Informasi akun | Inisial, nama + badge status akun (Aktif hijau / Nonaktif merah), email. Di kanan baris ini tombol **Nonaktifkan akun** (putih, teks merah) atau **Aktifkan akun** (biru). Di bawahnya 2 kolom (label kecil di atas, nilai di bawah): Paket, Masa aktif, Bergabung, Terakhir aktif. Tanpa paket: "Belum punya paket" dan —. Hanya dilihat, tidak bisa diubah |
| Riwayat transaksi | 5 transaksi terakhir (tanggal, no. invoice, paket, total, status), link **Lihat semua di Transaksi** |
| Progres kelas | Kelas yang pernah dibuka: judul, persen, jumlah materi selesai, terakhir dibuka |

Lihat semua di Transaksi membuka halaman [Transaksi](/langganan/admin-transaksi) dengan cari terisi nama member.

Untuk hadiah atau kompensasi, admin membuat voucher potongan 100% di menu Voucher.

## Nonaktifkan akun

| Aturan | Isi |
|---|---|
| Efek | Member tidak bisa masuk dan membuka kelas |
| Data | Paket, progres, dan riwayat transaksi tetap tersimpan |
| Masa aktif | Tetap berjalan, tidak dijeda |
| Aktifkan lagi | Tombol **Aktifkan akun** di detail member. Member bisa masuk lagi sesuai paketnya |

## User Interface

<StateGrid>
  <StateCard name="Daftar member" when="mcb-admin-langganan · Member" img="/screens/admin-member.png" />
  <StateCard name="Detail member" when="mcb-admin-langganan · Member" img="/screens/admin-member-detail.png" />
</StateGrid>

## Activity diagram

Alur cari / filter, buka detail, dan nonaktifkan / aktifkan akun.

<DrawioViewer src="/diagram/member-admin.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar member**

<StateGrid>
  <StateCard name="1.1 Daftar" when="Menu Member" img="/screens/admin-member.png" />
  <StateCard name="1.2 Belum ada member" when="Belum ada customer yang mendaftar" img="/screens/admin-member-kosong.png" />
  <StateCard name="1.3 Tidak ada hasil" when="Cari / filter tidak ketemu" img="/screens/admin-member-tidak-ada-hasil.png" />
  <StateCard name="1.4 Filter status" when="Klik Semua status" img="/screens/admin-member-filter-status.png" />
  <StateCard name="1.5 Filter paket" when="Klik Semua paket" img="/screens/admin-member-filter-paket.png" />
  <StateCard name="1.6 Pilih tanggal" when="Klik tombol tanggal" img="/screens/admin-member-pilih-tanggal.png" />
  <StateCard name="1.7 Export" when="Klik Export" img="/screens/admin-member-export.png" />
</StateGrid>

1.3 memakai [pola umum admin](/pengenalan/design-system#tidak-ada-hasil), varian ada filter.

**2. Detail member**

<StateGrid>
  <StateCard name="2.1 Detail" when="Klik Detail" img="/screens/admin-member-detail.png" />
  <StateCard name="2.2 Detail tanpa paket" when="Member belum / tidak punya paket" img="/screens/admin-member-detail-tanpa-paket.png" />
  <StateCard name="2.3 Detail akun nonaktif" when="Setelah Nonaktifkan akun" img="/screens/admin-member-detail-nonaktif.png" />
</StateGrid>

**3. Nonaktifkan & aktifkan akun**

<StateGrid>
  <StateCard name="3.1 Nonaktifkan akun" when="Klik Nonaktifkan akun" img="/screens/admin-member-nonaktifkan.png" />
  <StateCard name="3.2 Aktifkan akun" when="Klik Aktifkan akun" img="/screens/admin-member-aktifkan.png" />
</StateGrid>

## Halaman & redirect

| Aksi | Hasil |
|---|---|
| Klik Detail | Ke halaman detail member |
| Klik panah kembali | Kembali ke daftar, cari dan filter tetap |
| Klik Batal / ikon x di modal | Modal tutup, tidak ada yang berubah |
| Konfirmasi Nonaktifkan | Badge jadi Nonaktif, toast "Akun berhasil dinonaktifkan" |
| Konfirmasi Aktifkan | Badge jadi Aktif, toast "Akun berhasil diaktifkan" |
| Klik Hapus filter (1.3) | Cari dikosongkan, filter Status dan Paket kembali ke "Semua". Tanggal tidak berubah |
| Terapkan tanggal | Card ringkasan dan tabel ikut rentang tanggal bergabung |
| Klik Export CSV / Export PDF | File terunduh, toast "File sedang diunduh" |

## Edge case

| Kasus | Penanganan |
|---|---|
| Member nonaktif mencoba masuk | Ditolak dengan pesan akun dinonaktifkan |
| Member nonaktif sedang membuka kelas | Sesi berakhir saat halaman dimuat ulang |
| Paket berakhir saat akun nonaktif | Status tetap Nonaktif. Setelah diaktifkan, status jadi Aktif dan paketnya tetap berakhir |
| Member minta hadiah / kompensasi paket | Admin membuat voucher potongan 100%, member checkout sendiri |
| Pembayaran berhasil tapi paket tidak aktif | Dicek di Transaksi dan payment gateway. Status diperbarui dari payment gateway, bukan diubah manual |
| Belum ada kelas dibuka | Card Progres kelas: "Belum ada kelas yang dibuka." |

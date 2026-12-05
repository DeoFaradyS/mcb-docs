# Pembaruan

<p class="lead">Catatan setiap ada update di dokumentasi. Terbaru di atas.</p>

## 5 Desember 2026

<div class="upd">

- **[Foto produk](/admin/produk)** <Badge type="warning" text="Ubah" />  
  Maksimal 5 foto per produk (sebelumnya 9).
- **Prototype admin toko** <Badge type="tip" text="Baru" />  
  Produk, Pesanan, Kategori produk, dan Pengaturan toko bisa diklik (Present di FigCraft).
- **Unduh file FigCraft** <Badge type="tip" text="Baru" />  
  Tombol unduh di setiap halaman admin toko.
- **[Pengaturan toko](/admin/pengaturan-toko)** <Badge type="warning" text="Ubah" />  
  Kurir jadi checkbox sesuai daftar Komerce, card ikut gaya form Produk.
- **Ikon menu Toko di sidebar** <Badge type="warning" text="Ubah" />  
  Diganti ikon store (Lucide).
- **[Daftar pesanan](/admin/pesanan)** <Badge type="warning" text="Ubah" />  
  Tab Menunggu pickup, foto produk, batas kemas, cari pakai no. resi.
- **[Tampilan per tab pesanan](/admin/pesanan)** <Badge type="tip" text="Baru" />  
  Belum bayar, Perlu dikemas, Menunggu pickup, Dikirim, Selesai, Dibatalkan.
- **[Detail pesanan per status](/admin/pesanan)** <Badge type="tip" text="Baru" />  
  Belum bayar, Dikirim (lacak paket), Selesai, Dibatalkan.
- **[Kategori produk](/admin/kategori-produk)** <Badge type="warning" text="Ubah" />  
  Urutan (seret), toggle Tampil, modal tambah/edit, hapus (berisi produk tetap bisa, ada peringatan), ikut Kategori Toko Shopee.
- **[Pengaturan toko](/admin/pengaturan-toko)** <Badge type="warning" text="Ubah" />  
  Kontak pengirim, toggle per kurir (layanan & ongkir dari RajaOngkir), mode libur.
- **Aturan pesanan & kolom cara serah** <Badge type="danger" text="Hapus" />  
  Ikut Shopee: batas bayar 24 jam, batas kemas 2 hari, dan stok menipis ≤ 5 jadi aturan tetap sistem.
- **[Detail pesanan](/admin/pesanan)** <Badge type="tip" text="Baru" />  
  Catatan pembeli, riwayat pesanan, tombol Hubungi via WhatsApp.
- **Ikon & header admin toko** <Badge type="warning" text="Ubah" />  
  Emoji dan ⓘ diganti ikon Lucide, header tinggal dark mode + bahasa.
- **Halaman Pesanan di FigCraft** <Badge type="warning" text="Ubah" />  
  Disusun per flow: Daftar pesanan dan Proses pesanan.

</div>

## 4 Desember 2026

<div class="upd">

- **[Detail produk & riwayat stok](/admin/produk)** <Badge type="tip" text="Baru" />  
  Stok per variasi, tombol Atur stok, dan riwayat setiap perubahan stok.
- **[Atur stok (modal)](/admin/produk)** <Badge type="tip" text="Baru" />  
  Tambah / kurangi stok dengan alasan wajib, otomatis masuk riwayat.
- **[Stok di form produk](/admin/produk)** <Badge type="warning" text="Ubah" />  
  Jadi Stok awal, hanya diisi saat tambah produk.
- **[Kartu Lainnya (form produk)](/admin/produk)** <Badge type="danger" text="Hapus" />  
  Min/maks beli dan SKU induk tidak masuk MVP.
- **[State produk](/admin/produk)** <Badge type="tip" text="Baru" />  
  Edit produk (stok read-only), error validasi, daftar kosong, hapus, dan hapus ditolak.
- **[Status produk](/admin/produk)** <Badge type="warning" text="Ubah" />  
  Jadi toggle Aktif / Nonaktif di tabel, Draft dihapus.
- **[Warna stok](/admin/produk)** <Badge type="tip" text="Baru" />  
  Aturan menipis (1–5, oranye) dan habis (0, merah) ditulis di dokumentasi.
- **Halaman Produk di FigCraft** <Badge type="warning" text="Ubah" />  
  Disusun per flow (Daftar, Tambah, Detail & stok, Edit) dengan nomor state.
- **Desain toko** <Badge type="warning" text="Ubah" />  
  Pindah ke file `mcb-admin-toko`.

</div>

## 2 Desember 2026

<div class="upd">

- **[Pre-order (form produk admin)](/admin/produk)** <Badge type="danger" text="Hapus" />  
  Opsi Pre-order dan isian lama proses dihapus dari desain `mcb-admin` (Form dan Form tanpa variasi). Kartu Lainnya tinggal Min. beli, Maks. beli, SKU induk.
- **[Kategori produk (admin)](/admin/kategori-produk)** <Badge type="tip" text="Baru" />  
  Halaman sendiri untuk mengelompokkan produk toko, status Draft.
- **[Pengaturan toko (admin)](/admin/pengaturan-toko)** <Badge type="tip" text="Baru" />  
  Alamat asal kirim, kurir aktif, batas waktu bayar, status Draft.
- **Menu Admin** <Badge type="warning" text="Ubah" />  
  Dipisah jadi dua grup dengan garis pemisah: Admin (Masuk, Kelas) dan Toko (Produk, Pesanan, Kategori produk, Pengaturan toko).

</div>

## 29 November 2026

<div class="upd">

- **[Produk (admin)](/admin/produk)** <Badge type="tip" text="Baru" />  
  Usulan daftar, detail, dan form produk dengan variasi.
- **[Pesanan (admin)](/admin/pesanan)** <Badge type="tip" text="Baru" />  
  Alur seperti Shopee, resi otomatis dan cetak label.
- **[Pre-order (produk)](/admin/produk)** <Badge type="danger" text="Hapus" />  
  Tidak masuk MVP.
- **[Kelas (admin)](/admin/kelas)** <Badge type="tip" text="Baru" />  
  Usulan struktur Kategori → Kelas → Materi.
- **[12 halaman customer](/customer/beranda)** <Badge type="tip" text="Baru" />  
  Beranda sampai Profil, status masih Draft.
- **Pembaruan** <Badge type="tip" text="Baru" />  
  Halaman catatan perubahan ini.
- **Menu** <Badge type="warning" text="Ubah" />  
  Jadi tiga grup: Proyek, Customer, Admin, semua bahasa Indonesia.
- **[Menu admin Konten](/admin/kelas)** <Badge type="warning" text="Ubah" />  
  Usulan jadi Kelas, Kategori, Artikel, Mentor.
- **User Interface** <Badge type="warning" text="Ubah" />  
  Jadi galeri grid, sama seperti State.
- **[Masuk & daftar](/customer/masuk)** <Badge type="warning" text="Ubah" />  
  State jadi galeri gambar.
- **[Masuk admin](/admin/masuk)** <Badge type="warning" text="Ubah" />  
  Desain pindah ke file `mcb-admin` (Preline).
- **[Hak akses](/hak-akses)** <Badge type="warning" text="Ubah" />  
  Jadi satu tabel fitur × role.
- **Menu Daftar fitur, Istilah, Design system** <Badge type="danger" text="Hapus" />  
  Info design system pindah ke Ringkasan.
- **[State Akun nonaktif (admin)](/admin/masuk)** <Badge type="danger" text="Hapus" />  
  Super admin belum dibuat.
- **[Nama paket Basic / Pro / Elite](/customer/paket)** <Badge type="danger" text="Hapus" />  
  Nama paket diatur client.
- **Teks UI, kriteria selesai, checklist** <Badge type="danger" text="Hapus" />  
  Dihapus dari halaman fitur supaya ringkas.

</div>

## 28 November 2026

<div class="upd">

- **Situs dokumentasi** <Badge type="tip" text="Baru" />  
  Versi pertama untuk dev dan AI.
- **[Masuk & daftar](/customer/masuk)** <Badge type="tip" text="Baru" />  
  Customer hanya lewat Google, satu tombol.
- **[Masuk admin](/admin/masuk)** <Badge type="tip" text="Baru" />  
  Portal terpisah, email + kata sandi.
- **Ikon** <Badge type="warning" text="Ubah" />  
  Semua ikon pakai Lucide.

</div>

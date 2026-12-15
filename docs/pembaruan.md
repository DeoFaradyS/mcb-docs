# Pembaruan

<p class="lead">Catatan setiap ada update di dokumentasi. Terbaru di atas.</p>

## 15 Desember 2026

<div class="upd">

- **[Detail artikel](/konten/artikel)** <Badge type="tip" text="Baru" />  
  Desain halaman baca artikel, disamakan dengan admin Artikel: isi hanya pakai format yang ada di editor admin, author tampil di meta, kategori di customer pakai nama kategori admin. Semua artikel gratis, tidak ada artikel khusus member. Tanpa breadcrumb (detail pakai tombol "Kembali ke Artikel") dan tanpa tombol bagikan. Tambah activity diagram dan 3 state: Belum ada artikel, Tidak ada hasil, Artikel tidak ditemukan. Badge role jadi Publik.
- **[Pengaturan toko](/toko/admin-pengaturan-toko)** <Badge type="warning" text="Ubah" />  
  Alamat lengkap jadi textarea, kode pos pindah ke baris wilayah (tetap wajib). Mode libur: toggle di atas field pesan, field pesan selalu tampil, mati manual. State error baru (field merah + pesan).
- **[Kategori produk](/toko/admin-kategori-produk#edge-case)** <Badge type="tip" text="Baru" />  
  Validasi nama pakai pesan merah di bawah field (kosong, lebih dari 30 karakter, nama sudah dipakai). State error baru di desain dan halaman ini. Satu produk tetap satu kategori.
- **[Kategori produk](/toko/admin-kategori-produk)** <Badge type="warning" text="Ubah" />  
  Jumlah produk jadi teks biasa (tidak bisa diklik ke Daftar produk) supaya sederhana untuk MVP.
- **Keputusan terbuka yang sudah selesai** <Badge type="danger" text="Hapus" />  
  Poin yang sudah diputuskan dihapus dari daftar (isinya sudah ada di halaman). Berlaku di Produk (admin), Checkout, dan Pesanan.
- **[Produk (admin)](/toko/admin-produk#aturan-foto-sku-stok-menipis)** <Badge type="warning" text="Ubah" />  
  Keputusan terbuka diputuskan, mengikuti Shopee: foto maks 2 MB (JPG / PNG / WebP, min. 500×500 px), SKU opsional tanpa dibuat otomatis, stok menipis ≤ 5 sebagai aturan tetap sistem.
- **Sidebar per role** <Badge type="warning" text="Ubah" />  
  Menu kiri sekarang dikelompokkan **Customer** dan **Admin**, di bawahnya modul. Tiap halaman punya badge kecil: **Ready** (siap dikoding) atau **Design** (masih didesain).
- **Activity diagram baru** <Badge type="tip" text="Baru" />  
  [Voucher (admin)](/promo/admin-voucher#activity-diagram), [Voucher & kode](/promo/voucher-saya#activity-diagram) (dapat & pakai voucher hadiah), [Kategori produk](/toko/admin-kategori-produk#activity-diagram), dan [Pengaturan toko](/toko/admin-pengaturan-toko#activity-diagram). Sekarang semua halaman fitur punya activity diagram.
- **Badge status di judul halaman** <Badge type="danger" text="Hapus" />  
  Label Draft / Usulan / Review di sebelah judul tiap halaman dihapus.
- **Dokumentasi dipecah per modul** <Badge type="warning" text="Ubah" />  
  Folder `customer/` dan `admin/` diganti folder per modul: `konten/`, `akun/`, `kelas/`, `langganan/`, `toko/`, `promo/`. Halaman admin diberi awalan `admin-` (contoh `/toko/admin-produk`). Sidebar tiap modul dibagi sub-grup Customer dan Admin. Alamat lama (`/customer/...`, `/admin/...`) tidak dipakai lagi. Checkout pindah ke `/toko/checkout`, Voucher & kode ke `/promo/voucher-saya`.
- **[Voucher MVP](/promo/admin-voucher)** <Badge type="warning" text="Ubah" />  
  Disederhanakan jadi 2 jenis: **Kode diskon** (berlaku untuk Produk toko atau Paket langganan, nominal / persen, min. pembelian, kuota, 1x per member) dan **Voucher hadiah** (produk pemicu, paket gratis, berlaku setelah diterima). Voucher produk tertentu, tombol Klaim, dan maks. per pembeli ditunda setelah MVP.

</div>

## 12 Desember 2026

<div class="upd">

- **[Form voucher admin](/promo/admin-voucher#isian-form)** <Badge type="warning" text="Ubah" />  
  Disusun ulang mengikuti Buat Voucher di Shopee Seller Centre: Tipe voucher (toko / produk / paket / hadiah), Informasi voucher, Pengaturan diskon, Tampilan voucher, plus Pratinjau tiket di kanan. Label dipersingkat, helper panjang dihapus. Kolom "Berlaku untuk" di daftar diganti "Tipe".

</div>

## 11 Desember 2026

<div class="upd">

- **[Voucher hadiah beli produk](/promo/admin-voucher#voucher-hadiah)** <Badge type="tip" text="Baru" />  
  Beli produk tertentu, pembeli dapat voucher langganan (diskon atau gratis) yang masuk ke akunnya setelah pesanan Selesai. Tanpa kode, jadi tidak bisa dijual lagi. Admin: kartu Cara dapat, Produk pemicu, potongan Gratis. Customer: label bonus di detail produk, info voucher di pesanan Selesai, halaman Voucher & kode (dulu Redeem kode) dengan tombol Aktifkan.
- **Sidebar admin per modul** <Badge type="warning" text="Ubah" />  
  Menu admin dikelompokkan: Dashboard, Kelas (Kelas, Video, Kategori, Author), Langganan (Paket, Transaksi, Member), Toko (Produk, Pesanan, Kategori produk, Pengaturan toko), Promo (Voucher), Konten (Artikel), Pengaturan. Member masuk modul Langganan karena isinya status paket member. Jadi komponen "Sidebar admin" dengan varian menu aktif, dipakai di semua halaman admin.
- **File desain admin dipecah per modul** <Badge type="warning" text="Ubah" />  
  Admin dipecah jadi satu file per modul biar ringan: `mcb-admin-umum` (Dashboard + komponen sidebar), `mcb-admin-akun`, `mcb-admin-kelas`, `mcb-admin-langganan`, `mcb-admin-toko`, `mcb-admin-promo`, `mcb-admin-konten`. Tombol unduh di tiap halaman admin mengunduh file modulnya. Customer tetap satu file. Di prototype, menu sidebar ke modul lain tidak bisa diklik karena beda file.
- **[Pembagian modul](/#modul)** <Badge type="tip" text="Baru" />  
  Fitur dikelompokkan jadi 6 modul: Konten, Akun, Kelas, Langganan, Toko, Promo. Sidebar dokumentasi dan page di file FigCraft customer dan admin ikut disusun per modul.
- **[Voucher](/promo/admin-voucher)** <Badge type="tip" text="Baru" />  
  Desain admin voucher: daftar (status Akan datang / Berjalan / Berakhir), form tambah dengan Berlaku untuk (semua, produk toko, paket, item tertentu), potongan nominal atau persen + maks. potongan, min. belanja, kuota total dan per member, periode. Desain lama (modal Single / Multiple) dihapus, pertanyaannya dicatat di keputusan terbuka.
- **[Masuk & daftar](/akun/masuk)** <Badge type="warning" text="Ubah" />  
  Jadi modal di atas halaman (bukan halaman sendiri). Muncul saat klik Masuk, ikon keranjang, atau Beli. Setelah masuk tetap di halaman tadi.
- **Navbar guest** <Badge type="warning" text="Ubah" />  
  Tombol Masuk dan Daftar jadi satu tombol Masuk, badge keranjang hanya tampil setelah masuk.
- **State akun nonaktif** <Badge type="danger" text="Hapus" />  
  Digabung ke state Gagal, beda di teks alert saja.
- **[Katalog produk](/toko/produk)** <Badge type="tip" text="Baru" />  
  State filter & urutkan, hasil kosong, kartu produk Habis, tombol Terapkan untuk filter harga.
- **Urutan Terlaris** <Badge type="danger" text="Hapus" />  
  Belum ada data jumlah terjual.
- **[Checkout](/toko/checkout)** <Badge type="warning" text="Ubah" />  
  GoSend dihapus. Kode promo ada di Keranjang dan Checkout, tersinkron (tetap 1 voucher per transaksi). State baru: belum ada alamat (form langsung muncul), pilih alamat, bayar (popup Midtrans), pembayaran berhasil.
- **Biaya layanan** <Badge type="danger" text="Hapus" />  
  Dihapus dari Checkout dan rincian pembayaran di detail pesanan.
- **[Detail produk](/toko/produk)** <Badge type="tip" text="Baru" />  
  State Ditambahkan ke keranjang: toast + link Lihat keranjang, badge keranjang bertambah.
- **Activity diagram Produk & Checkout** <Badge type="tip" text="Baru" />  
  Alur lihat produk sampai keranjang, dan checkout sampai pembayaran Midtrans.
- **Prototype customer toko** <Badge type="tip" text="Baru" />  
  Beranda, produk, masuk, keranjang, checkout, bayar, sampai detail pesanan bisa diklik (flow "Toko: belanja sampai bayar").
- **[Batas waktu ulasan](/toko/pesanan#beri-ulasan)** <Badge type="warning" text="Ubah" />  
  Diputuskan tanpa batas di MVP, cukup 1 ulasan per pesanan Selesai.
- **Payment gateway** <Badge type="info" text="Catatan" />  
  Sementara pakai Midtrans.
- **Page Keranjang & checkout** <Badge type="warning" text="Ubah" />  
  Nomor caption dirapikan (1.x Keranjang, 2.x Checkout), nama frame disamakan.

</div>

## 6 Desember 2026

<div class="upd">

- **[Pesanan selesai otomatis](/toko/pesanan)** <Badge type="tip" text="Baru" />  
  Pesanan Dikirim jadi Selesai otomatis 3 hari setelah paket sampai kalau pembeli lupa klik Pesanan diterima.
- **[Detail pesanan (customer)](/toko/pesanan)** <Badge type="warning" text="Ubah" />  
  Produk di atas Pengiriman, tombol aksi tetap di bawah, tombol Kembali pakai ikon, lacak paket tampil 3 terbaru + Muat lebih banyak, state baru Paket sampai dengan tanggal selesai otomatis.
- **Keranjang & checkout** <Badge type="warning" text="Ubah" />  
  Digabung jadi satu page di file desain customer.
- **[Checkout](/toko/checkout)** <Badge type="warning" text="Ubah" />  
  Nama menu Pembayaran jadi Checkout, voucher dibawa dari Keranjang, batas bayar 24 jam, kurir dari Pengaturan toko.
- **File desain customer** <Badge type="warning" text="Ubah" />  
  Jadi satu file mcb-customer.figcraft (landing, kelas, toko, akun) dan bisa diunduh dari setiap halaman customer.
- **[Catatan: pesanan dibatalkan admin](/toko/pesanan#keputusan-terbuka)** <Badge type="info" text="Catatan" />  
  Belum dibahas: refund kalau sudah dibayar, batal setelah ada resi, notifikasi, voucher. Ada catatan kuning di FigCraft.

</div>

## 5 Desember 2026

<div class="upd">

- **[Keranjang](/toko/keranjang)** <Badge type="tip" text="Baru" />  
  5 state (default, sebagian dipilih & tidak tersedia, voucher terpakai, konfirmasi hapus, kosong). Ongkir tidak tampil, notifikasi voucher pakai toast, 1 voucher per transaksi.
- **[Pesanan (customer)](/toko/pesanan)** <Badge type="warning" text="Ubah" />  
  Judul jadi Pesanan, detail per status (Belum bayar, Dikemas, Dikirim, Selesai, Dibatalkan), beri ulasan dari detail pesanan Selesai.
- **[Ulasan di detail produk](/toko/produk)** <Badge type="warning" text="Ubah" />  
  Tampil 5 ulasan terbaru, tombol Muat 5 ulasan lagi (ganti Lihat semua ulasan).
- **[Detail produk (customer)](/toko/produk)** <Badge type="danger" text="Hapus" />  
  Tabel spesifikasi dihapus, info produk cukup di deskripsi.
- **[Foto produk](/toko/admin-produk)** <Badge type="warning" text="Ubah" />  
  Maksimal 5 foto per produk (sebelumnya 9).
- **Prototype admin toko** <Badge type="tip" text="Baru" />  
  Produk, Pesanan, Kategori produk, dan Pengaturan toko bisa diklik (Present di FigCraft).
- **Unduh file FigCraft** <Badge type="tip" text="Baru" />  
  Tombol unduh di setiap halaman admin toko.
- **[Pengaturan toko](/toko/admin-pengaturan-toko)** <Badge type="warning" text="Ubah" />  
  Kurir jadi checkbox sesuai daftar Komerce, card ikut gaya form Produk.
- **Ikon menu Toko di sidebar** <Badge type="warning" text="Ubah" />  
  Diganti ikon store (Lucide).
- **[Daftar pesanan](/toko/admin-pesanan)** <Badge type="warning" text="Ubah" />  
  Tab Menunggu pickup, foto produk, batas kemas, cari pakai no. resi.
- **[Tampilan per tab pesanan](/toko/admin-pesanan)** <Badge type="tip" text="Baru" />  
  Belum bayar, Perlu dikemas, Menunggu pickup, Dikirim, Selesai, Dibatalkan.
- **[Detail pesanan per status](/toko/admin-pesanan)** <Badge type="tip" text="Baru" />  
  Belum bayar, Dikirim (lacak paket), Selesai, Dibatalkan.
- **[Kategori produk](/toko/admin-kategori-produk)** <Badge type="warning" text="Ubah" />  
  Urutan (seret), toggle Tampil, modal tambah/edit, hapus (berisi produk tetap bisa, ada peringatan), ikut Kategori Toko Shopee.
- **[Pengaturan toko](/toko/admin-pengaturan-toko)** <Badge type="warning" text="Ubah" />  
  Kontak pengirim, toggle per kurir (layanan & ongkir dari RajaOngkir), mode libur.
- **Aturan pesanan & kolom cara serah** <Badge type="danger" text="Hapus" />  
  Ikut Shopee: batas bayar 24 jam, batas kemas 2 hari, dan stok menipis ≤ 5 jadi aturan tetap sistem.
- **[Detail pesanan](/toko/admin-pesanan)** <Badge type="tip" text="Baru" />  
  Catatan pembeli, riwayat pesanan, tombol Hubungi via WhatsApp.
- **Ikon & header admin toko** <Badge type="warning" text="Ubah" />  
  Emoji dan ⓘ diganti ikon Lucide, header tinggal dark mode + bahasa.
- **Halaman Pesanan di FigCraft** <Badge type="warning" text="Ubah" />  
  Disusun per flow: Daftar pesanan dan Proses pesanan.

</div>

## 4 Desember 2026

<div class="upd">

- **[Detail produk & riwayat stok](/toko/admin-produk)** <Badge type="tip" text="Baru" />  
  Stok per variasi, tombol Atur stok, dan riwayat setiap perubahan stok.
- **[Atur stok (modal)](/toko/admin-produk)** <Badge type="tip" text="Baru" />  
  Tambah / kurangi stok dengan alasan wajib, otomatis masuk riwayat.
- **[Stok di form produk](/toko/admin-produk)** <Badge type="warning" text="Ubah" />  
  Jadi Stok awal, hanya diisi saat tambah produk.
- **[Kartu Lainnya (form produk)](/toko/admin-produk)** <Badge type="danger" text="Hapus" />  
  Min/maks beli dan SKU induk tidak masuk MVP.
- **[State produk](/toko/admin-produk)** <Badge type="tip" text="Baru" />  
  Edit produk (stok read-only), error validasi, daftar kosong, hapus, dan hapus ditolak.
- **[Status produk](/toko/admin-produk)** <Badge type="warning" text="Ubah" />  
  Jadi toggle Aktif / Nonaktif di tabel, Draft dihapus.
- **[Warna stok](/toko/admin-produk)** <Badge type="tip" text="Baru" />  
  Aturan menipis (1–5, oranye) dan habis (0, merah) ditulis di dokumentasi.
- **Halaman Produk di FigCraft** <Badge type="warning" text="Ubah" />  
  Disusun per flow (Daftar, Tambah, Detail & stok, Edit) dengan nomor state.
- **Desain toko** <Badge type="warning" text="Ubah" />  
  Pindah ke file `mcb-admin-toko`.

</div>

## 2 Desember 2026

<div class="upd">

- **[Pre-order (form produk admin)](/toko/admin-produk)** <Badge type="danger" text="Hapus" />  
  Opsi Pre-order dan isian lama proses dihapus dari desain `mcb-admin` (Form dan Form tanpa variasi). Kartu Lainnya tinggal Min. beli, Maks. beli, SKU induk.
- **[Kategori produk (admin)](/toko/admin-kategori-produk)** <Badge type="tip" text="Baru" />  
  Halaman sendiri untuk mengelompokkan produk toko, status Draft.
- **[Pengaturan toko (admin)](/toko/admin-pengaturan-toko)** <Badge type="tip" text="Baru" />  
  Alamat asal kirim, kurir aktif, batas waktu bayar, status Draft.
- **Menu Admin** <Badge type="warning" text="Ubah" />  
  Dipisah jadi dua grup dengan garis pemisah: Admin (Masuk, Kelas) dan Toko (Produk, Pesanan, Kategori produk, Pengaturan toko).

</div>

## 29 November 2026

<div class="upd">

- **[Produk (admin)](/toko/admin-produk)** <Badge type="tip" text="Baru" />  
  Usulan daftar, detail, dan form produk dengan variasi.
- **[Pesanan (admin)](/toko/admin-pesanan)** <Badge type="tip" text="Baru" />  
  Alur seperti Shopee, resi otomatis dan cetak label.
- **[Pre-order (produk)](/toko/admin-produk)** <Badge type="danger" text="Hapus" />  
  Tidak masuk MVP.
- **[Kelas (admin)](/kelas/admin-kelas)** <Badge type="tip" text="Baru" />  
  Usulan struktur Kategori → Kelas → Materi.
- **[12 halaman customer](/konten/beranda)** <Badge type="tip" text="Baru" />  
  Beranda sampai Profil, status masih Draft.
- **Pembaruan** <Badge type="tip" text="Baru" />  
  Halaman catatan perubahan ini.
- **Menu** <Badge type="warning" text="Ubah" />  
  Jadi tiga grup: Proyek, Customer, Admin, semua bahasa Indonesia.
- **[Menu admin Konten](/kelas/admin-kelas)** <Badge type="warning" text="Ubah" />  
  Usulan jadi Kelas, Kategori, Artikel, Mentor.
- **User Interface** <Badge type="warning" text="Ubah" />  
  Jadi galeri grid, sama seperti State.
- **[Masuk & daftar](/akun/masuk)** <Badge type="warning" text="Ubah" />  
  State jadi galeri gambar.
- **[Masuk admin](/akun/admin-masuk)** <Badge type="warning" text="Ubah" />  
  Desain pindah ke file `mcb-admin` (Preline).
- **[Hak akses](/hak-akses)** <Badge type="warning" text="Ubah" />  
  Jadi satu tabel fitur × role.
- **Menu Daftar fitur, Istilah, Design system** <Badge type="danger" text="Hapus" />  
  Info design system pindah ke Ringkasan.
- **[State Akun nonaktif (admin)](/akun/admin-masuk)** <Badge type="danger" text="Hapus" />  
  Super admin belum dibuat.
- **[Nama paket Basic / Pro / Elite](/langganan/paket)** <Badge type="danger" text="Hapus" />  
  Nama paket diatur client.
- **Teks UI, kriteria selesai, checklist** <Badge type="danger" text="Hapus" />  
  Dihapus dari halaman fitur supaya ringkas.

</div>

## 28 November 2026

<div class="upd">

- **Situs dokumentasi** <Badge type="tip" text="Baru" />  
  Versi pertama untuk dev dan AI.
- **[Masuk & daftar](/akun/masuk)** <Badge type="tip" text="Baru" />  
  Customer hanya lewat Google, satu tombol.
- **[Masuk admin](/akun/admin-masuk)** <Badge type="tip" text="Baru" />  
  Portal terpisah, email + kata sandi.
- **Ikon** <Badge type="warning" text="Ubah" />  
  Semua ikon pakai Lucide.

</div>

# Pembaruan

<p class="lead">Catatan setiap ada update di dokumentasi. Terbaru di atas.</p>

## 24 Desember 2026

<div class="upd">

- **[Pesanan (admin)](/toko/admin-pesanan)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. Halaman ditulis ulang: daftar dengan filter kurir dan tanggal, detail per status, alasan batal, dan integrasi RajaOngkir (Komerce). State dinomori ulang 1.1–7.3. Pengiriman hanya dijemput kurir, Antar ke agen dihapus. Catatan pembeli, riwayat pesanan, dan Tandai paket sampai dihapus. Activity diagram dan gambar diperbarui.
- **[Pesanan](/toko/pesanan)** <Badge type="warning" text="Ubah" />  
  Batalkan pesanan harus memilih alasan (2.2–2.4). State batal dipecah jadi Tidak dibayar, Dibatalkan pembeli, Dibatalkan toko (2.5–2.7). State 4.2 Masuk estimasi tiba dan 4.3 Lewat estimasi tiba ditambahkan: tombol Pesanan diterima muncul mulai hari pertama estimasi tiba, walau kurir belum menandai paket sampai. Paket sampai jadi 4.4, Pesanan diterima jadi 4.5.
- **[Produk (admin)](/toko/admin-produk)** <Badge type="warning" text="Ubah" />  
  Ukuran paket jadi **wajib**, karena dibutuhkan Komerce untuk membuat resi. Gambar diperbarui, juga di [Kategori](/toko/admin-kategori-produk) dan [Pengaturan toko](/toko/admin-pengaturan-toko).
- **[Pesanan](/toko/pesanan)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**, kecuali state 5.2 Selesai, dapat voucher yang menunggu pembahasan Voucher. Tab dan kartu Dibatalkan ditambahkan, total di daftar sama dengan detail, baris Diskon voucher tampil di rincian. Kartu Belum bayar menampilkan batas bayar, tombol Pesanan diterima baru muncul setelah paket sampai, Beli lagi jadi tombol biasa, dan daftar dimuat per 10 pesanan. Langkah status jadi Dipesan, Dibayar, Dikirim, Diterima. State dipecah per status: Belum bayar, Dikemas, Dikirim, Selesai, dan Beri ulasan. Aturan setelah popup Midtrans dan activity diagram ditambahkan. Pembatalan dan refund setelah dibayar masuk setelah MVP.
- **[Keranjang](/toko/keranjang)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. State 1.4 Tidak ada yang dicentang, 1.5 Produk dihapus (toast Urungkan), dan 1.6 Toko libur ditambahkan. Variasi produk tampil di semua baris. Aturan hapus, ringkasan, dan toko libur diperjelas. Activity diagram dan gambar diperbarui.
- **[Checkout](/toko/checkout)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. Aturan voucher diperjelas: 1 kode per transaksi, dipotong sekali, beda semua produk dan produk tertentu. Form alamat memakai dropdown Provinsi, Kota / kabupaten, Kecamatan. State 2.5 Pilih provinsi, 2.6 Voucher produk tertentu, 2.7 Kode ditolak, 2.8 Ubah alamat, dan 2.9 Hapus alamat ditambahkan, juga tabel pesan error. Alamat hanya diatur di Checkout, tidak di Profil. Activity diagram dan gambar diperbarui.

</div>

## 22 Desember 2026

<div class="upd">

- **Kelas (customer)** <Badge type="tip" text="Ready to dev" />  
  [Katalog kelas](/kelas/katalog), [Detail kelas](/kelas/detail-modul), dan [Riwayat kelas](/kelas/riwayat-kelas) jadi **Ready to dev**. Activity diagram ketiga halaman ditambahkan, juga gambar dropdown dan hasil kosong. Guest boleh membuka materi preview gratis tanpa masuk, urutan default katalog Terbaru.

- **[Detail kelas](/kelas/detail-modul)** <Badge type="warning" text="Ubah" />  
  Mentor (foto + nama) tampil di bawah judul kelas. State 2.7 Paket tidak mencakup ditambahkan, dengan tombol ganti ke paket termurah. Setelah bayar atau batal, kembali ke kelas. Video saja tanpa teks.
- **[Katalog kelas](/kelas/katalog)** <Badge type="danger" text="Hapus" />  
  Badge Gratis / paket di kartu kelas dihapus.
- **[Kelas (admin)](/kelas/admin-kelas), [Member](/langganan/admin-member)** <Badge type="danger" text="Hapus" />  
  Tandai selesai dan progres belajar dihapus. Detail member menampilkan Riwayat kelas.

- **[Riwayat kelas](/kelas/riwayat-kelas)** <Badge type="warning" text="Ubah" />  
  Nama halaman **Kelas saya** jadi **Riwayat kelas**. Progres belajar dihapus. State Paket habis dihapus (ditangani di Detail kelas), state kosong jadi **Belum ada riwayat**.
- **[Detail kelas](/kelas/detail-modul)** <Badge type="warning" text="Ubah" />  
  Nama halaman Detail modul jadi Detail kelas. State 2.1–2.6 ditambahkan dengan gambar dari FigCraft.

- **[Paket & langganan](/langganan/paket)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. Activity diagram ganti paket dan bayar ditambahkan. Aturan ditegaskan: 1 member 1 paket aktif, tidak ada upgrade / downgrade.

- **[Paket & langganan](/langganan/paket)** <Badge type="warning" text="Ubah" />  
  Halaman Pembayaran (1.3) dan state Downgrade diblokir dihapus, bayar lewat popup Midtrans. Ganti paket (1.2): tombol Kembali tanpa judul, paket mengikuti Beranda, paket aktif nonaktif berlabel Paket kamu, Ringkasan (paket, subtotal, total), peringatan sisa hangus. Modal Detail transaksi jadi 2 kolom dengan rincian Subtotal, Diskon / promo, Total. State Menunggu (1.5) menampilkan nama paket dan kolom Detail. Gambar dan file desain diperbarui.

</div>

## 21 Desember 2026

<div class="upd">

- **[Kelas (admin)](/kelas/admin-kelas)** <Badge type="warning" text="Ubah" />  
  Fitur **Terjadwal** dihapus. Status tinggal Draft / Terbit, diatur dengan switch di tabel dan card Status. Gambar diperbarui dari FigCraft.

- **Aturan langganan baru** <Badge type="warning" text="Ubah" />  
  [Paket (admin)](/langganan/admin-paket#aturan-langganan): **ganti paket** bebas, ke yang lebih murah atau lebih mahal. Bayar penuh, paket baru langsung aktif, sisa paket lama **hangus** setelah member menyetujui. Paket yang sama tidak bisa dibeli selama masih aktif, dan pemilik paket Selamanya tidak bisa ganti.
- **[Paket & langganan](/langganan/paket)** <Badge type="warning" text="Ubah" />  
  Gambar diperbarui dari FigCraft. Fitur berhenti langganan dihapus. State Belum langganan dan Menunggu pembayaran sudah ada gambarnya. State Downgrade diblokir tidak dipakai lagi. Frame 1.2 masih perlu konfirmasi ganti paket. Riwayat pembayaran: kolom Metode diganti Detail, ada modal Detail transaksi (1.1b) tanpa cetak invoice.

</div>

## 19 Desember 2026

<div class="upd">

- **Sidebar admin Toko & Konten** <Badge type="warning" text="Berubah" />  
  Sidebar di file `mcb-admin-toko` dan `mcb-admin-konten` disamakan dengan modul lain: ada menu **Mentor**, Kelas berisi Kelas + Kategori (Video dan Author dihapus), Konten berisi Artikel, Kategori, Banner. Screenshot Produk, Pesanan, Kategori produk, Pengaturan toko, Artikel, Kategori artikel, dan Banner diperbarui.
- **Langganan (admin)** <Badge type="tip" text="Ready to dev" />  
  Semua halaman admin Langganan ([Paket](/langganan/admin-paket), [Transaksi](/langganan/admin-transaksi), [Member](/langganan/admin-member)) sudah **Ready to dev**.
- **[Member (admin)](/langganan/admin-member)** <Badge type="tip" text="Baru" />  
  Halaman Member didesain ulang. 3 card ringkasan (Total member, Langganan aktif, Akun nonaktif), cari + filter Status / Paket, tombol pilih tanggal (tanggal bergabung) + Export CSV / PDF di kanan atas, tabel No, Nama, Paket, Berlaku sampai, Status (Aktif / Nonaktif). Halaman detail member 1 kolom: Informasi akun (paket, masa aktif, bergabung, terakhir aktif), riwayat transaksi, progres kelas. **Nonaktifkan / Aktifkan akun** dengan modal dan tombol Preline. Admin tidak bisa memberi atau mengubah paket member. Activity diagram ditambahkan. Desain lama (card placeholder, tombol Ubah Paket di tabel) dihapus.
- **[Transaksi (admin)](/langganan/admin-transaksi)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**.
- **[Transaksi (admin)](/langganan/admin-transaksi)** <Badge type="tip" text="Baru" />  
  Halaman Transaksi didesain ulang: riwayat pembelian paket oleh member. Card ringkasan polos tanpa ikon (Pendapatan, Transaksi berhasil). Di kanan atas: tombol pilih tanggal (pilihan cepat + kalender rentang, tanggal masa depan tidak bisa dipilih) dan tombol Export (CSV / PDF). Cari + filter Status / Paket (dropdown Preline), tabel dengan Tanggal di kiri tanpa email member dan status Berhasil / Menunggu / Gagal / Kedaluwarsa, dan modal detail (Metode, rincian harga + voucher, Cetak invoice untuk transaksi Berhasil). Tampilan Invoice PDF, Export PDF, dan Export CSV ditambahkan, plus activity diagram. Admin hanya melihat. Desain lama (card placeholder) dihapus.

- **[Paket (admin)](/langganan/admin-paket)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. Dokumentasi dirapikan mengikuti gaya Kelas dan Mentor. Activity diagram baru: tambah / edit paket, pilih paket rekomendasi, hapus paket.
- **[Kategori kelas](/kelas/admin-kategori-kelas), [Mentor](/mentor/admin-mentor)** <Badge type="tip" text="Baru" />  
  Activity diagram ditambahkan: tambah / edit dan hapus (termasuk kasus masih dipakai).
- **Bagian "Untuk dev" dihapus** <Badge type="danger" text="Hapus" />  
  Dari halaman [Kelas](/kelas/admin-kelas), [Paket](/langganan/admin-paket), dan [Artikel](/konten/admin-artikel). Catatan teknis (nama tabel, scheduler) dibuang. Yang berupa aturan dipindah ke Edge case / Aturan langganan.
- **[Paket (admin)](/langganan/admin-paket)** <Badge type="warning" text="Ubah" />  
  **Akses kelas per paket:** card baru Akses kelas, pilih **Semua kelas** atau **Pilih kelas** (cari + centang kelas). Tabel daftar dapat kolom Akses. **Paket rekomendasi:** dipilih lewat select di toolbar Daftar paket (maks. 1, bisa Tidak ada), badge dikunci "Rekomendasi". State baru 1.3 Pilih paket rekomendasi (dropdown Preline). **Aturan langganan:** prabayar tanpa cancel, ganti paket = beli baru (masa aktif mulai ulang, sisa hangus), paket Selamanya tidak bisa ganti. Komponen dirapikan ke Preline: switch, checkbox, ikon seret & hapus, link Tambah benefit. Card kanan tetap **Status**: switch Tampil bergaya Kategori artikel (label kiri, switch kanan). Garis input yang terpotong di baris benefit dan Harga diperbaiki. Sidebar Paket: menu Video dan Author dihapus, Mentor ditambahkan.

- **[Pola card form admin](/pengenalan/design-system#card-form)** <Badge type="warning" text="Ubah" />  
  Semua card di form admin sekarang sama dengan Toko (card Preline dengan header): judul card di header (16 px, tebal) dengan garis bawah, isian di body. Diterapkan di form Kelas + modal materi, form Artikel (card Informasi artikel, Gambar sampul, Status), dan form Paket (Informasi paket, Status). Judul card pakai kata lengkap: Informasi kelas, Informasi artikel, Informasi paket. Label di atas isian pertama yang dobel dengan judul card dihapus.

- **[Kelas (admin)](/kelas/admin-kelas)** <Badge type="tip" text="Ready to dev" />  
  Status jadi **Ready to dev**. Dokumentasi dirapikan: bagian Daftar kelas, Form kelas (tabel isian), Materi, dan Untuk dev. Keputusan: 1 kelas = 1 mentor, preview gratis boleh lebih dari 1 materi tanpa batas. Akses per paket dan lampiran preview menyusul di modul Paket.
- **[Mentor](/mentor/admin-mentor), [Kategori kelas](/kelas/admin-kategori-kelas)** <Badge type="warning" text="Ubah" />  
  Teks dokumentasi dirapikan (lebih singkat, pesan error jadi tabel sendiri). State **Tidak ada hasil** ditambahkan di kedua halaman.
- **[Tidak ada hasil (pola umum admin)](/pengenalan/design-system#tidak-ada-hasil)** <Badge type="tip" text="Baru" />  
  Satu desain untuk semua tabel admin saat cari / filter tidak ketemu: ikon search-x, "Tidak ada hasil", "Coba kata kunci lain atau hapus filter.", tombol Hapus filter. Dua varian: **ada filter** (tombol Hapus filter) dan **cari saja** ("Coba kata kunci lain.", tombol Hapus pencarian). Frame-nya sudah ditambahkan di Kelas, Kategori kelas, Mentor, Artikel, Kategori artikel, dan Kategori produk. Produk, Pesanan, Paket, dan Voucher menyusul saat dibahas.
- **[Pilih jadwal (Artikel & Kelas)](/konten/admin-artikel#pilih-jadwal)** <Badge type="warning" text="Ubah" />  
  Isian Tanggal & jam terbit di Artikel dan Kelas sekarang sama: satu isian berikon kalender ("19 Des 2026, 12:00 WIB"). Klik isian membuka datepicker Preline: bulan dengan panah ‹ ›, kalender, pilih jam & menit, tombol Batal / Terapkan. State baru **Pilih jadwal** di kedua halaman.
- **[Kelas (admin)](/kelas/admin-kelas#state)** <Badge type="tip" text="Baru" />  
  State lengkap, disusun 4 section: Daftar kelas (+ Belum ada kelas), Tambah & edit kelas (+ Error isian, Edit kelas dengan badge status), Materi (+ Hapus materi), Hapus kelas (konfirmasi, peringatan kalau kelas sedang dipelajari member, toast Berhasil). Tabel Pesan error dan redirect ditambahkan.
- **[Hapus kelas](/kelas/admin-kelas#edge-case)** <Badge type="warning" text="Ubah" />  
  Kelas yang sedang dipelajari member **tetap bisa dihapus**, karena kelas diakses lewat langganan (bukan dibeli per kelas). Modal menampilkan jumlah member, peringatan progres ikut hilang, dan saran ubah ke Draft. Tombol: Batal / Hapus tetap. Dev pakai soft delete.
- **[Kategori kelas jadi opsional](/kelas/admin-kategori-kelas)** <Badge type="warning" text="Ubah" />  
  Bintang di isian Kategori form Kelas dihapus. Kelas tanpa kategori hanya muncul di filter "Semua". Kategori yang masih dipakai sekarang **bisa dihapus**, kelasnya jadi Tanpa kategori (state "Hapus ditolak" diganti konfirmasi). State Error isian Kelas sekarang contohnya Judul, Mentor, dan Thumbnail.
- **[Kelas (admin): rapikan](/kelas/admin-kelas)** <Badge type="warning" text="Ubah" />  
  Tabel daftar: kolom **Tanggal terbit**, contoh baris Terjadwal (badge biru), thumbnail bergambar, kategori kosong = —. Toolbar editor Teks di modal materi pakai ikon, sama dengan Artikel. State baru materi: Error isian, Upload video (progress), Upload gagal, Edit materi. Simpan materi tetap aktif dan menampilkan error kalau video & teks kosong. Halaman FigCraft "Kelas (usulan)" jadi "Kelas". Form Tambah kelas sekarang kosong (placeholder + "Belum ada materi"), versi terisi ada di Edit kelas. Activity diagram Kelas diperbarui: tanpa Tingkat, ada alur materi, upload video, Terjadwal (scheduler), dan hapus dengan peringatan.
- **[Keputusan Kelas](/kelas/admin-kelas#keputusan-terbuka)** <Badge type="tip" text="Baru" />  
  Materi boleh video atau teks salah satu. Progres pakai centang per materi. Video diunggah ke server MCB sendiri (MP4, maks. 500 MB).

</div>

## 18 Desember 2026

<div class="upd">

- **[Kelas (admin)](/kelas/admin-kelas)** <Badge type="warning" text="Ubah" />  
  Kategori + Mentor pindah ke bawah Judul (sebelum Deskripsi), sama dengan form Artikel. Thumbnail pakai dropzone Preline. Status kelas ditambah **Terjadwal** (isian tanggal & jam, otomatis terbit). Modal materi: label "(opsional)" dihapus, lampiran maks. **5 file** per materi. Urutan materi bebas.
- **Menu Video dihapus** <Badge type="danger" text="Hapus" />  
  Menu *Kelas › Video* dihapus dari sidebar dan desain. Video cukup diunggah lewat materi di [form Kelas](/kelas/admin-kelas), jadi tidak ada dua tempat upload video. Grup Kelas sekarang: Kelas, Kategori.
- **Menu kiri dokumentasi (Admin)** <Badge type="warning" text="Ubah" />  
  Urutan grup Admin disamakan dengan sidebar aplikasi admin: Mentor, Kelas, Langganan, Toko, Promo, Konten. Mentor jadi satu link langsung (tanpa sub-menu). Semua halaman kategori cukup bernama **Kategori**, grupnya yang membedakan (Kelas / Toko / Konten).
- **[Mentor](/mentor/admin-mentor)** <Badge type="tip" text="Baru" />  
  Menu *Kelas › Author* diganti menu sendiri **Mentor** di bawah Dashboard, karena dipakai di Kelas (mentor) dan Artikel (author) dan harus diisi sebelum membuat kelas. Isian: foto, nama, Instagram / TikTok / YouTube, lewat modal (Role dihapus). Mentor yang masih dipakai tidak bisa dihapus. Sidebar di file Kelas sudah diperbarui; isian Author di [Artikel](/konten/admin-artikel) sekarang ambil dari Mentor. Status: **Ready to dev**.
- **[Kategori kelas](/kelas/admin-kategori-kelas)** <Badge type="tip" text="Baru" />  
  Desain lama diganti, sekarang sama persis dengan Kategori artikel dan Kategori produk: daftar dengan seret urutan, switch Tampil, modal tambah / edit, error, state kosong. Beda satu hal: kategori yang masih dipakai kelas **tidak bisa dihapus** (kelas wajib punya kategori). Status: **Ready to dev**.
- **[Kelas (admin)](/kelas/admin-kelas)** <Badge type="warning" text="Ubah" />  
  Isian dan filter **Tingkat** dihapus. Desain dirapikan ikut Preline dan pola Artikel: sidebar dan header baru tanpa ikon sisa template, kolom cari berikon, tombol + Tambah kelas berikon. Form: tombol kembali ‹ di judul, Kategori + Mentor sejajar, Status jadi radio card Draft / Terbit di kartu kanan bersama tombol Batal / Simpan draft, bintang wajib merah. Frame dikelompokkan per flow.
- **[Paket (admin)](/langganan/admin-paket)** <Badge type="tip" text="Baru" />  
  Desain admin Paket dirombak ikut Preline dan pola Kategori / Artikel: sidebar baru, toolbar cari + tombol di luar tabel, kolom Durasi, Harga, Member aktif, switch Tampil, urutan diseret. Form jadi halaman 2 kartu: Nama, Durasi (atau Berlaku selamanya), Harga, Benefit di kiri; info akses kelas, switch Tampil, tombol di kanan. Isian Akses modul dihapus (usulan: semua paket membuka semua kelas). State baru: Belum ada paket, Error isian, Hapus ditolak (paket masih dipakai member).
- **[Artikel: chip kategori](/konten/artikel#daftar-artikel)** <Badge type="warning" text="Ubah" />  
  Chip kategori selalu 1 baris yang bisa digeser ke samping, tidak turun ke baris berikutnya walau kategori banyak. Desktop: fade di kanan + tombol ›. HP: geser pakai jari. Berlaku juga di state Tidak ada hasil.
- **[Kategori artikel](/konten/admin-kategori-artikel)** <Badge type="tip" text="Baru" />  
  Menu baru Admin › Konten › Kategori artikel. Sama persis dengan Kategori produk: nama (maks. 30, unik), switch Tampil, urutan diseret, tambah / edit lewat modal, hapus tetap bisa (artikel jadi Tanpa kategori). Kategori artikel, produk, dan kelas dipisah per modul. Sidebar Konten di desain admin sekarang: Artikel, Kategori, Banner. Status: **Ready to dev**.
- **Label sidebar "Kategori"** <Badge type="warning" text="Ubah" />  
  Menu kategori di sidebar cukup ditulis "Kategori" di tiap grup (Kelas, Toko, Konten), seperti WordPress / WooCommerce. Judul halaman di header ikut sidebar, juga "Kategori".
- **Modal admin ikut Preline** <Badge type="warning" text="Ubah" />  
  Semua modal admin disamakan dengan modal Preline: lebar 570 px, header bergaris bawah dengan judul 18 px dan tombol ✕, footer bergaris atas, tombol hapus merah. Berlaku di Kategori artikel, [Kategori produk](/toko/admin-kategori-produk), [Produk](/toko/admin-produk) (hapus, hapus ditolak, atur stok), dan [Pesanan](/toko/admin-pesanan) (atur pengiriman). Tombol tambah di Kategori artikel pakai ikon + dan kolom cari pakai ikon kaca pembesar.
- **[Banner (admin)](/konten/admin-banner)** <Badge type="tip" text="Baru" />  
  Menu baru Admin › Konten › Banner untuk slide gambar di Beranda. Isian cuma gambar (wajib) dan link tujuan. Banner baru langsung tampil, disembunyikan lewat switch Tampil di daftar. Urutan diseret lewat ⋮⋮, maks. 5. Modal dan error mengikuti Preline. Banner di [Beranda](/konten/beranda) sekarang diatur dari menu ini, bukan dari kode. Status: **Ready to dev**.
- **[Profil](/akun/profil#isian)** <Badge type="warning" text="Ubah" />  
  Isian Nama tampilan dihapus, cukup Nama lengkap (otomatis dari Google, boleh diubah). Navbar menampilkan kata pertama nama lengkap. Penanda isian wajib pakai bintang *, bukan label "(opsional)". Isian nomor diberi label "Nomor telepon" (ikut Shopee) dan jadi opsional karena Google tidak memberi nomor telepon. Nomor wajib di form alamat saat checkout, terisi otomatis dari Profil kalau ada ([Checkout](/toko/checkout#alamat) ikut diperbarui). Field Email dibuat lebih jelas disabled. Nomor telepon pakai awalan tetap +62 (Indonesia saja), disimpan sebagai 62812…, berlaku juga di form alamat Checkout. Status: **Ready to dev**.
- **[Artikel (admin)](/konten/admin-artikel)** <Badge type="tip" text="Baru" />  
  Halaman dokumentasi baru di Admin › Konten: daftar, isian wajib, pesan error, state, dan activity diagram. Toggle Akses Publik dihapus dari desain admin (tabel dan form) karena semua artikel gratis. Judul form edit dibetulkan jadi "Edit Artikel". Desain dirapikan seperti Banner: 7 state dalam 1 section (frame dobel dihapus), ikon sisa template dihapus, teks upload bahasa Indonesia, aksi tabel cuma teks Edit / Hapus, modal hapus gaya Preline. State baru: Error isian dan Belum ada artikel. Form ditata ulang ala CMS: Judul, Kategori + Author, dan Konten (editor tinggi) di kiri; Gambar sampul dan Status (dekat tombol simpan) di kanan. Field baru **Status** berupa radio: Draft (default), Terbit, Terjadwal. Terjadwal punya isian tanggal & jam dan otomatis jadi Terbit saat waktunya tiba. Tabel punya kolom Tanggal terbit dan badge Status; form Edit menampilkan badge status di judul. State baru: Terjadwal. Kategori jadi opsional (kosong = Tanpa kategori, tampil di chip Semua). Bintang isian wajib di form admin Konten (Artikel, Kategori, Banner) sekarang merah. Status: **Ready to dev** (sumber data Author masih keputusan terbuka).
- **[Navbar saat scroll](/konten/beranda#navbar-saat-scroll)** <Badge type="tip" text="Baru" />  
  Navbar sticky di semua halaman customer. Mobile: sembunyi saat scroll ke bawah, muncul saat scroll ke atas. Latar hitam 80% + blur saat di-scroll. 2 state baru di desain. Aturan geser banner (panah, geser jari, klik titik) juga ditambahkan.
- **[Beranda](/konten/beranda)** <Badge type="warning" text="Ubah" />  
  Section Artikel terbaru disamakan dengan modul Artikel. Dokumentasi dilengkapi: isi per section dan sumber datanya, state Desktop / Tablet / Mobile, activity diagram, redirect, dan edge case. FAQ dan footer ditulis langsung di kode. Banner diatur dari [Banner (admin)](/konten/admin-banner). Badge role jadi Publik. Status: **Ready to dev**.
- **[Produk: toko libur](/toko/produk#toko-libur)** <Badge type="tip" text="Baru" />  
  Banner kuning di atas navbar saat mode libur aktif, isinya Pesan untuk pembeli dari admin. Hanya di halaman toko (Daftar produk, Detail produk, Keranjang). Tombol Tambah ke keranjang dan Beli sekarang nonaktif. 2 state baru di desain.

</div>

## 15 Desember 2026

<div class="upd">

- **[Profil](/akun/profil)** <Badge type="warning" text="Ubah" />  
  Tabel isian wajib / opsional, state Error isian, pesan error per field, dan activity diagram. Email jadi field disabled (ikut Google). Bagian Kata sandi dihapus karena masuk hanya lewat Google.
- **Tampilan dokumentasi** <Badge type="warning" text="Ubah" />  
  Font dan warna mengikuti dokumentasi Tailwind CSS: Inter untuk teks, IBM Plex Mono untuk kode dan label kecil, warna abu-abu Tailwind, isi 16 px dengan jarak baris lega. Link di dalam teks pakai garis bawah biru. Badge teks Ready / Design di menu kiri diganti ikon Lucide: **code** hijau = Ready to dev, **pen-tool** kuning = masih desain (arti ikon ada di [Cara pakai](/panduan/cara-pakai#arti-ikon-di-menu-kiri)).
- **[Detail artikel](/konten/artikel)** <Badge type="tip" text="Baru" />  
  Desain halaman baca artikel, disamakan dengan admin Artikel: isi hanya pakai format yang ada di editor admin, author tampil di meta, kategori di customer pakai nama kategori admin. Semua artikel gratis, tidak ada artikel khusus member. Tanpa breadcrumb (detail pakai tombol "Kembali ke Artikel") dan tanpa tombol bagikan. Tambah activity diagram dan 3 state: Belum ada artikel, Tidak ada hasil, Artikel tidak ditemukan. Badge role jadi Publik. Status: **Ready to dev**.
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

# Beranda

<FeatureMeta :role="['Publik']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Halaman depan untuk semua pengunjung, tanpa login.</p>

## User Interface

<StateGrid>
  <StateCard name="Desktop" when="mcb-customer · Beranda · 1440" img="/screens/beranda.png" />
  <StateCard name="Tablet" when="mcb-customer · Beranda · 768" img="/screens/beranda-tablet.png" />
  <StateCard name="Mobile" when="mcb-customer · Beranda · 390" img="/screens/beranda-mobile.png" />
</StateGrid>

## Isi halaman

Urut dari atas.

| Section | Isi | Data dari |
|---|---|---|
| Navbar | Guest: tombol Masuk. Member: avatar dan keranjang. Sticky, lihat [Navbar saat scroll](#navbar-saat-scroll) | Akun |
| Banner | Slide gambar dengan titik penanda jumlah slide. Ganti slide: klik panah ‹ › (desktop & tablet), geser jari (tablet & mobile), atau klik titik. Geser otomatis tiap 5 detik | [Admin › Banner](/konten/admin-banner) |
| Produk | 4 produk terbaru + tombol Lihat semua produk | Produk aktif |
| Kelas | Filter Semua / Gratis / Basic / Pro / Elite, 4 kelas terbaru + tombol Lihat semua kelas. Kartu sama dengan menu Kelas: nama kelas, kategori · mentor, jumlah materi. Badge Basic / Pro / Elite menandai paket minimum. Kelas gratis tanpa badge | Kelas |
| Pilih paket | Basic, Pro, Elite: harga per bulan dan benefit. Pro diberi label populer | Paket langganan |
| Pertanyaan | 5 pertanyaan. Klik untuk buka, satu terbuka sekaligus | Kode |
| Artikel terbaru | 3 artikel terbaru + tombol Lihat semua artikel | Artikel |
| Footer | Link Kelas, Komunitas, Bantuan | Kode |

**Kode** artinya isinya ditulis langsung oleh dev, tidak diatur dari admin. Mau ganti, minta dev.

Banner yang tampil hanya yang nyala di admin, urut sesuai urutan di sana. Satu gambar dipakai di semua layar.

Beranda tidak punya bar kuning. Bar kuning hanya untuk [toko libur](/toko/produk#toko-libur).

## Navbar saat scroll

Berlaku di **semua halaman customer**.

| Layar | Perilaku |
|---|---|
| Desktop & tablet | Selalu menempel di atas (sticky) |
| Mobile | Scroll ke bawah: navbar sembunyi. Scroll ke atas: navbar muncul lagi |

| Posisi | Latar navbar |
|---|---|
| Paling atas halaman | Hitam solid #0A0A0A |
| Saat di-scroll | Hitam 80% + blur 12px, konten di belakang terlihat samar |
| Browser tanpa dukungan blur | Hitam solid |

Garis bawah tipis #262626 selalu ada. Bar kuning toko libur ikut menempel di atas navbar dan tetap solid.

<StateGrid>
  <StateCard name="Saat scroll (desktop)" when="Halaman di-scroll" img="/screens/beranda-navbar-scroll.png" />
  <StateCard name="Saat scroll (mobile)" when="Scroll ke atas, navbar muncul" img="/screens/beranda-navbar-scroll-mobile.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/beranda.drawio" />

## State

<StateGrid>
  <StateCard name="Desktop" when="Lebar 1024 ke atas" img="/screens/beranda.png" />
  <StateCard name="Tablet" when="Lebar 768–1023" img="/screens/beranda-tablet.png" />
  <StateCard name="Mobile" when="Lebar di bawah 768" img="/screens/beranda-mobile.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik kartu produk / kelas / artikel | Ke halaman detailnya |
| Klik Lihat semua | Ke halaman Produk / Kelas / Artikel |
| Klik filter kelas | Kartu kelas berganti, tetap di Beranda |
| Guest klik Pilih paket | Modal masuk, lalu lanjut ke pembayaran paket |
| Member klik Pilih paket | Ke pembayaran paket |
| Member klik paket yang sedang aktif | Ke halaman Langganan |

## Edge case

| Kasus | Penanganan |
|---|---|
| Banner 1 slide | Panah dan titik disembunyikan, tidak geser |
| Tidak ada banner tampil | Section banner disembunyikan |
| Data kurang dari jumlah tampil | Tampilkan yang ada |
| Data kosong | Section disembunyikan |
| Filter kelas tanpa hasil | Teks "Belum ada kelas untuk paket ini." |
| Gambar gagal dimuat | Ikon gambar abu-abu |

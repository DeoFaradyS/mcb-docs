# Pesanan <Badge type="info" text="Draft" />

<p class="lead">Riwayat pesanan produk fisik dan detailnya per status, termasuk tracking pengiriman dan beri ulasan setelah pesanan selesai.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Daftar pesanan" when="mcb-customer · Pesanan" img="/screens/pesanan.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## Detail pesanan per status

<StateGrid>
  <StateCard name="Belum bayar" when="Pesanan dibuat, belum dibayar" img="/screens/pesanan-detail-belum-bayar.png" />
  <StateCard name="Dikemas" when="Sudah dibayar, admin mengemas" img="/screens/pesanan-detail-dikemas.png" />
  <StateCard name="Dikirim" when="Resi dibuat, paket di kurir" img="/screens/pesanan-detail.png" />
  <StateCard name="Paket sampai" when="Kurir menandai paket sampai, menunggu konfirmasi" img="/screens/pesanan-detail-sampai.png" />
  <StateCard name="Selesai" when="Paket diterima" img="/screens/pesanan-detail-selesai.png" />
  <StateCard name="Dibatalkan" when="Lewat batas bayar / dibatalkan" img="/screens/pesanan-detail-dibatalkan.png" />
  <StateCard name="Beri ulasan" when="Klik Beri ulasan di detail Selesai" img="/screens/pesanan-beri-ulasan.png" />
</StateGrid>

| Status | Yang tampil | Tombol |
|---|---|---|
| **Belum bayar** | Batas bayar, langkah Dibayar menunggu, tanpa resi & lacak | Batalkan pesanan, **Bayar sekarang** |
| **Dikemas** | Batas kirim, tanpa resi & lacak | Hubungi admin |
| **Dikirim** | Kurir, no. resi, lacak paket, info "punya 3 hari setelah paket sampai" | Hubungi admin, **Pesanan diterima** |
| **Dikirim · paket sampai** | Alert **Selesai otomatis [tanggal, jam]**, langkah Diterima menunggu konfirmasi | Hubungi admin, **Pesanan diterima** |
| **Selesai** | Semua langkah selesai, tanggal diterima | Beli lagi, **Beri ulasan** |
| **Dibatalkan** | Alasan batal, tanpa langkah & pengiriman | **Beli lagi** |

Status **Menunggu pickup** di admin tampil sebagai **Dikemas** untuk pembeli.

**Layout detail:** urutan Status → Produk → Pengiriman & lacak → Rincian pembayaran, tombol aksi di paling bawah. Tombol kembali cukup ikon ‹ + "Kembali".

**Lacak paket:** tampil 3 kejadian terbaru (terbaru di atas), tombol **Muat lebih banyak** menampilkan sisanya di tempat.

## Pesanan selesai otomatis

| Aturan | Isi |
|---|---|
| Manual | Pembeli klik **Pesanan diterima** di detail pesanan Dikirim |
| Otomatis | Kalau pembeli lupa, pesanan jadi **Selesai** sendiri **3 hari** setelah kurir menandai paket sampai (data dari Komerce) |
| Info ke pembeli | Saat masih di kurir: "Setelah paket sampai, kamu punya 3 hari untuk klik Pesanan diterima…". Setelah paket sampai: alert dengan **tanggal & jam pasti** selesai otomatis (waktu paket sampai + 3 hari) |
| Setelah selesai | Tetap bisa **Beri ulasan** |

## Beri ulasan

| Aturan | Isi |
|---|---|
| Kapan bisa | Hanya pesanan **Selesai**, lewat tombol **Beri ulasan** di detail pesanan. Tidak ada batas waktu |
| Isi per produk | Bintang 1–5 (**wajib**) + komentar (opsional, maks 500 karakter) |
| Banyak produk | Satu modal berisi semua produk di pesanan itu |
| Setelah dikirim | Tombol jadi **Sudah diulas** (nonaktif), ulasan tampil di detail produk |
| Ubah / hapus ulasan | Tidak ada di MVP |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Pesanan | Ke Masuk |
| Klik pesanan / Lihat detail | Ke detail pesanan sesuai status |
| Klik Bayar sekarang | Ke halaman pembayaran |

## Edge case

| Kasus | Penanganan |
|---|---|
| Lewat batas bayar | Dibatalkan otomatis, stok kembali |
| Ada produk belum diberi bintang | Kirim ulasan ditolak, produk itu diberi pesan "Pilih bintang dulu" |
| Produk sudah dihapus admin | Tetap bisa diulas dari pesanan, tapi ulasan tidak tampil di toko |

## Keputusan terbuka

- [ ] **Pesanan dibatalkan admin** (perlu diskusi tim): kapan boleh, refund kalau sudah dibayar, masih boleh batal setelah ada resi, notifikasi ke pembeli, voucher kembali atau hangus, stok kembali otomatis
- [ ] Data tracking diambil dari mana
- [x] Batas waktu memberi ulasan: **tanpa batas** di MVP. Pesanan Selesai bisa diulas kapan saja, 1 kali per pesanan
- [ ] Upload foto di ulasan (belum masuk MVP)
- [ ] Filter Dibatalkan perlu ditambah di daftar pesanan?

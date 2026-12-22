# Paket & langganan

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Status langganan, riwayat pembayaran, ganti paket, dan bayar. Nama paket dan kelas yang terbuka diatur client.</p>

Aturan lengkap ada di [Aturan langganan](/langganan/admin-paket#aturan-langganan).

## Ringkasan aturan

1 member hanya punya **1 paket aktif**. Tidak ada upgrade atau downgrade, semuanya **Ganti paket**.

| Kondisi member | Yang bisa dilakukan |
|---|---|
| Belum punya paket, atau paket sudah habis | Beli paket apa pun |
| Paket aktif, mau paket **lain** (lebih murah atau lebih mahal) | Bisa ganti paket. Bayar penuh, sisa paket lama hangus |
| Paket aktif, mau paket **yang sama** | Tidak bisa dibeli |
| Punya paket **Selamanya** | Tidak bisa ganti paket |

Tidak ada pembatalan, refund, atau perpanjangan otomatis.

## User Interface

<StateGrid>
  <StateCard name="Langganan" when="mcb-customer · Langganan" img="/screens/langganan.png" />
  <StateCard name="Ganti paket" when="mcb-customer · Langganan" img="/screens/langganan-ganti.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/langganan-customer.drawio" />

## State

Nomor sama dengan frame di file FigCraft.

<StateGrid>
  <StateCard name="1.1 Langganan" when="Punya paket aktif" img="/screens/langganan.png" />
  <StateCard name="1.1b Detail transaksi" when="Klik Detail di riwayat" img="/screens/langganan-detail.png" />
  <StateCard name="1.2 Ganti paket" when="Klik Ganti paket" img="/screens/langganan-ganti.png" />
  <StateCard name="1.4 Belum langganan" when="Member tanpa paket aktif" img="/screens/langganan-belum.png" />
  <StateCard name="1.5 Menunggu pembayaran" when="Tagihan belum dibayar" img="/screens/langganan-menunggu.png" />
</StateGrid>

::: warning Desain yang masih perlu disesuaikan
- **1.2** belum menampilkan daftar kelas yang hilang (lihat Konfirmasi ganti paket).
- **Detail transaksi** baru ada contoh status Berhasil, belum ada Menunggu dan Gagal.
:::

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Langganan | Ke Masuk |
| Klik Ganti paket (1.1) | Ke Ganti paket (1.2) |
| Klik Detail di riwayat (1.1) | Modal Detail transaksi (1.1b), tetap di halaman Langganan |
| Klik Tutup di modal | Modal tutup |
| Klik Kembali (1.2) | Ke Langganan (1.1) |
| Pilih paket lain, centang setuju, lalu Lanjut ke pembayaran (1.2) | Popup Midtrans |
| Klik Lanjut bayar (1.5) | Popup Midtrans |

## Edge case

| Kasus | Penanganan |
|---|---|
| Ganti paket berkali-kali | Boleh, tidak dibatasi. Sisa paket sebelumnya hangus setiap kali ganti |
| Pembayaran belum selesai | Status Menunggu pembayaran (1.5). Paket lama tetap aktif, baru hangus setelah pembayaran berhasil |
| Paket baru tidak punya kelas yang ada di paket lama | Kelas itu terkunci. Daftarnya ditampilkan sebelum bayar |

## Aturan lain

| Hal | Aturan |
|---|---|
| Pengingat sebelum paket habis | H-7 dan H-1 |

## Detail transaksi

Kolom riwayat: Tanggal, Paket, Jumlah, Status, Detail. Metode hanya tampil di modal. Tidak ada cetak atau unduh invoice untuk member.

| Bagian modal | Isi |
|---|---|
| Atas | Judul |
| Info (2 kolom, label di atas nilai) | No. invoice, waktu bayar, paket (+ durasi), masa aktif, metode, status |
| Rincian (berurutan ke bawah) | Subtotal, diskon / promo (potongan, atau —), total |
| Tombol | Tutup |

## Halaman Ganti paket (1.2)

| Bagian | Isi |
|---|---|
| Atas | Tombol ikon + teks Kembali, tanpa judul halaman |
| Pilih paket | Paket sama dengan Beranda. Paket aktif diredupkan, berlabel Paket kamu, tidak bisa dipilih |
| Ringkasan | Paket, subtotal, total |
| Pembayaran | Lewat popup Midtrans, tidak ada halaman pilih metode sendiri |

Nama dan harga paket di gambar (Basic, Pro, Elite) adalah contoh dari Beranda.

## Konfirmasi ganti paket

Tampil di halaman Ganti paket (1.2) kalau member masih punya paket aktif. Peringatan sisa hangus memakai Alert warning.

| Bagian | Isi |
|---|---|
| Sisa masa aktif | Jumlah hari paket lama yang hangus |
| Kelas yang hilang | Kelas di paket lama yang tidak ada di paket baru |
| Persetujuan | Checkbox. Tombol Lanjut ke pembayaran nonaktif sebelum dicentang |

## Keputusan terbuka

- [ ] Aturan voucher gratis paket saat member masih punya paket aktif (dibahas nanti)

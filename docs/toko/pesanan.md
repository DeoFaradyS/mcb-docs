# Pesanan

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Riwayat pesanan produk toko. Member memantau status, melacak paket, mengonfirmasi pesanan diterima, dan memberi ulasan.</p>

Pesanan dibuat dari [Checkout](/toko/checkout). Langganan kelas tidak muncul di sini.

## User Interface

<StateGrid>
  <StateCard name="Daftar pesanan" when="mcb-customer · Pesanan" img="/screens/pesanan.png" />
  <StateCard name="Detail pesanan" when="mcb-customer · Pesanan" img="/screens/pesanan-detail.png" />
</StateGrid>

## Status

| Status | Kapan |
|---|---|
| **Belum bayar** | Pesanan dibuat, menunggu pembayaran (batas 24 jam) |
| **Dikemas** | Pembayaran berhasil, admin mengemas |
| **Dikirim** | Paket sudah diambil kurir |
| **Selesai** | Member klik Pesanan diterima, atau otomatis 3 hari setelah paket sampai |
| **Dibatalkan** | Dibatalkan member atau admin, atau lewat 24 jam belum dibayar |

Status **Menunggu pickup** di [admin](/toko/admin-pesanan) tampil sebagai **Dikemas** untuk member.

## Daftar pesanan

| Bagian | Aturan |
|---|---|
| Tab | Semua, Belum bayar, Dikemas, Dikirim, Selesai, Dibatalkan |
| Urutan | Terbaru di atas |
| Kartu | Tanggal, no. invoice, badge status, produk pertama, Total pesanan |
| Lebih dari 1 produk | Tampil "+N produk lainnya" |
| Total pesanan | Sudah termasuk diskon voucher dan ongkir, sama dengan total di detail |
| Jumlah | 10 pesanan. **Muat lebih banyak** menambah 10 berikutnya, tombol hilang kalau semua sudah tampil |
| Kosong | "Tidak ada pesanan", kalimat "Pesanan kamu akan muncul di sini.", dan tombol Lihat produk. Sama untuk semua tab |

| Status | Catatan kuning di kartu | Tombol di kartu |
|---|---|---|
| Belum bayar | "Bayar sebelum [tanggal, jam]" | Lihat detail, **Bayar sekarang** |
| Dikemas | - | Lihat detail |
| Dikirim | - | Lihat detail |
| Dikirim, masuk estimasi tiba | - | Lihat detail, **Pesanan diterima** |
| Dikirim, lewat estimasi tiba | "Lewat estimasi tiba [tanggal]" | Lihat detail, **Pesanan diterima** |
| Dikirim, paket sampai | "Paket sudah sampai. Selesai otomatis [tanggal, jam]" | Lihat detail, **Pesanan diterima** |
| Selesai, Dibatalkan | - | Lihat detail, Beli lagi |

Tombol kuning (ditulis tebal) hanya untuk yang butuh tindakan member.

## Detail pesanan

Urutan: Status, Produk, Pengiriman, Rincian pembayaran, lalu tombol di paling bawah.

| Status | Yang tampil | Tombol |
|---|---|---|
| **Belum bayar** | Batas bayar (kuning) dan keterangan batal otomatis. Tanpa metode pembayaran, resi, dan lacak paket | Batalkan pesanan, **Bayar sekarang** |
| **Dikemas** | Batas kirim (2 hari setelah dibayar) dan keterangan resi. Tanpa resi dan lacak paket | Hubungi admin |
| **Dikirim** | Estimasi tiba, resi, lacak paket | Hubungi admin |
| **Dikirim, masuk estimasi tiba** | Sama dengan Dikirim | Hubungi admin, **Pesanan diterima** |
| **Dikirim, lewat estimasi tiba** | "Lewat estimasi tiba [tanggal]", banner "Paketnya sudah kamu terima?". Badge tetap Dikirim | Hubungi admin, **Pesanan diterima** |
| **Dikirim, paket sampai** | Waktu paket sampai, banner "Konfirmasi sebelum [tanggal, jam]". Badge tetap Dikirim | Hubungi admin, **Pesanan diterima** |
| **Selesai** | Tanggal diterima. Tombol [Beri ulasan](#beri-ulasan) di baris tiap produk | Beli lagi |
| **Dibatalkan** | Alasan batal. Tanpa langkah status dan pengiriman | Beli lagi |

| Bagian | Aturan |
|---|---|
| Bawah judul | No. invoice dan waktu pesanan dibuat: "dipesan [tanggal] pukul [jam]" |
| Alasan batal: otomatis | "Tidak dibayar sampai [tanggal, jam]" |
| Alasan batal: oleh member | "Dibatalkan pembeli [tanggal, jam]" dan "Alasan: [alasan]" |
| Alasan batal: oleh admin | "Dibatalkan toko [tanggal, jam]" dan "Alasan: [alasan]" |
| Rincian pembayaran | Metode pembayaran, Total harga, Diskon voucher, Ongkos kirim, total. Diskon hanya tampil kalau pakai voucher |
| Nomor resi | Ada ikon salin |
| Estimasi tiba | Tanggal paket diambil kurir + lama kirim (`etd` dari RajaOngkir, disimpan di pesanan saat checkout). Rentang ditampilkan apa adanya, mis. "17–18 Nov 2026" |
| Lacak paket | 3 kejadian terbaru. **Lihat semua riwayat** menampilkan sisanya di tempat |
| Hubungi admin | Buka WhatsApp admin di tab baru |
| Beli lagi | Semua produk di pesanan itu masuk Keranjang. Produk yang habis tidak ikut |

Data lacak paket dari Komerce.

::: warning Kartu voucher hadiah jangan dikerjakan dulu
State 5.2 menunggu pembahasan modul [Voucher](/promo/admin-voucher#voucher-hadiah). Untuk sekarang, pesanan Selesai memakai state 5.1.
:::

### Langkah status

| Status | Dipesan | Dibayar | Dikirim | Diterima |
|---|---|---|---|---|
| Belum bayar | Tanggal, jam | Menunggu | - | - |
| Dikemas | Tanggal, jam | Tanggal, jam | Menunggu | - |
| Dikirim (juga saat paket sampai) | Tanggal, jam | Tanggal, jam | Tanggal, jam | Menunggu |
| Selesai | Tanggal, jam | Tanggal, jam | Tanggal, jam | Tanggal, jam |

| Tampilan | Arti |
|---|---|
| Lingkaran kuning penuh | Sudah terjadi, tampil tanggal dan jam |
| Lingkaran garis kuning | Langkah berikutnya, tampil "Menunggu" |
| Lingkaran abu | Belum sampai, tanpa keterangan |

Dikemas hanya tampil di badge, bukan langkah sendiri.

## Setelah popup Midtrans

| Kondisi | Yang tampil |
|---|---|
| Pembayaran sudah terkonfirmasi | Detail Dikemas, toast "Pembayaran berhasil" |
| Sudah bayar, konfirmasi belum masuk | Detail Belum bayar, toast "Pembayaran sedang dicek". Tombol Batalkan pesanan dan Bayar sekarang nonaktif. Setelah konfirmasi masuk, halaman berubah sendiri jadi Dikemas |
| Pembayaran gagal | Detail Belum bayar, toast merah "Pembayaran gagal, coba lagi" |
| Popup ditutup sebelum bayar | Detail Belum bayar, tanpa toast |

## Batalkan pesanan

Hanya pesanan **Belum bayar** yang bisa dibatalkan. Member harus memilih alasan di modal.

| Bagian | Aturan |
|---|---|
| Alasan | Wajib: Ingin ubah pesanan, Salah alamat, Tidak jadi beli, Lainnya |
| Lainnya | Muncul kolom teks, wajib diisi, maks. 100 karakter |
| Alasan belum dipilih | "Pilih alasan dulu." |
| Lainnya tanpa teks | "Tulis alasannya dulu." |

Alasannya tampil di detail pesanan member dan [admin](/toko/admin-pesanan).

| Yang terjadi | Hasil |
|---|---|
| Status | Jadi Dibatalkan, tidak bisa dibayar lagi |
| Stok | Kembali |
| Voucher | Kembali otomatis: member bisa memakai kodenya lagi dan kuotanya bertambah 1. Kalau masa berlakunya sudah lewat, hangus |

Aturan yang sama berlaku saat pesanan batal otomatis atau dibatalkan admin.

Di modal, kalimat "Voucher yang dipakai bisa digunakan lagi." hanya tampil kalau pesanan memakai voucher yang masih berlaku. Voucher ditandai terpakai sejak pesanan dibuat, bukan sejak dibayar.

::: warning Setelah MVP
Pembatalan dan refund untuk pesanan yang sudah dibayar **belum dibuat**. Kalau ada masalah, member memakai tombol Hubungi admin.
:::

## Pesanan diterima

| Bagian | Aturan |
|---|---|
| Kapan tombol muncul | Saat kurir menandai paket sampai, atau mulai **hari pertama estimasi tiba**, mana yang lebih dulu. Contoh: estimasi 17–18 Nov, tombol muncul mulai 17 Nov. Tampil di daftar dan detail |
| Estimasi kosong (`etd` = "-") | Tombol muncul 7 hari setelah paket dikirim |
| Manual | Klik **Pesanan diterima**, lalu konfirmasi. Status jadi Selesai dan tidak bisa diubah |
| Otomatis | **3 hari** setelah kurir menandai paket sampai. Kalau kurir belum menandai, pesanan tidak selesai otomatis |

## Beri ulasan

| Aturan | Isi |
|---|---|
| Kapan bisa | Hanya pesanan Selesai, tanpa batas waktu |
| Letak tombol | Di baris tiap produk. Satu produk satu modal, member bebas mengulas yang mana dulu atau tidak sama sekali |
| Isi | Bintang 1–5 (wajib) dan komentar (opsional, maks. 500 karakter) |
| Arti bintang | 1 Sangat buruk, 2 Buruk, 3 Cukup, 4 Bagus, 5 Sangat bagus. Tampil di sebelah bintang |
| Nilai awal | Kosong, tidak ada bintang yang terpilih |
| Batas | 1 ulasan per produk per pesanan |
| Setelah dikirim | Tombol di produk itu jadi **Sudah diulas** (nonaktif), produk lain tidak berubah. Ulasan tampil di [detail produk](/toko/produk#ulasan) |
| Ubah / hapus | Tidak ada di MVP |

## Activity diagram

Alur bayar, batal, terima pesanan, sampai beri ulasan.

<DrawioViewer src="/diagram/pesanan-customer.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar pesanan**

<StateGrid>
  <StateCard name="1.1 Daftar pesanan" when="Menu Akun, Pesanan" img="/screens/pesanan.png" />
  <StateCard name="1.2 Tidak ada pesanan" when="Tab yang dibuka kosong" img="/screens/pesanan-kosong.png" />
</StateGrid>

**2. Belum bayar**

<StateGrid>
  <StateCard name="2.1 Belum bayar" when="Pesanan dibuat, belum dibayar" img="/screens/pesanan-detail-belum-bayar.png" />
  <StateCard name="2.2 Batalkan pesanan" when="Klik Batalkan pesanan di 2.1" img="/screens/pesanan-batalkan.png" />
  <StateCard name="2.3 Alasan lainnya" when="Pilih Lainnya" img="/screens/pesanan-batalkan-lainnya.png" />
  <StateCard name="2.4 Alasan belum dipilih" when="Klik Batalkan pesanan di modal" img="/screens/pesanan-batalkan-error.png" />
  <StateCard name="2.5 Tidak dibayar" when="Lewat batas bayar" img="/screens/pesanan-detail-dibatalkan.png" />
  <StateCard name="2.6 Dibatalkan pembeli" when="Member membatalkan di 2.2" img="/screens/pesanan-detail-dibatalkan-pembeli.png" />
  <StateCard name="2.7 Dibatalkan toko" when="Admin membatalkan pesanan" img="/screens/pesanan-detail-dibatalkan-toko.png" />
</StateGrid>

**3. Dikemas**

<StateGrid>
  <StateCard name="3.1 Pembayaran berhasil" when="Kembali dari popup Midtrans" img="/screens/checkout-berhasil.png" />
  <StateCard name="3.2 Dikemas" when="Sudah dibayar, admin mengemas" img="/screens/pesanan-detail-dikemas.png" />
</StateGrid>

**4. Dikirim**

<StateGrid>
  <StateCard name="4.1 Dikirim" when="Paket sudah diambil kurir" img="/screens/pesanan-detail.png" />
  <StateCard name="4.2 Masuk estimasi tiba" when="Mulai hari pertama estimasi" img="/screens/pesanan-detail-masuk-estimasi.png" />
  <StateCard name="4.3 Lewat estimasi tiba" when="Kurir belum menandai paket sampai" img="/screens/pesanan-detail-lewat-estimasi.png" />
  <StateCard name="4.4 Paket sampai" when="Kurir menandai paket sampai" img="/screens/pesanan-detail-sampai.png" />
  <StateCard name="4.5 Pesanan diterima" when="Klik Pesanan diterima di 4.2, 4.3, atau 4.4" img="/screens/pesanan-diterima.png" />
</StateGrid>

**5. Selesai**

<StateGrid>
  <StateCard name="5.1 Selesai" when="Klik Pesanan diterima / otomatis 3 hari" img="/screens/pesanan-detail-selesai.png" />
  <StateCard name="5.2 Selesai, dapat voucher" when="Menunggu pembahasan Voucher" img="/screens/pesanan-detail-selesai-voucher.png" />
</StateGrid>

**6. Beri ulasan**

<StateGrid>
  <StateCard name="6.1 Beri ulasan" when="Klik Beri ulasan di produk" img="/screens/pesanan-beri-ulasan.png" />
  <StateCard name="6.2 Ulasan diisi" when="Bintang dan komentar terisi" img="/screens/pesanan-ulasan-diisi.png" />
  <StateCard name="6.3 Belum pilih bintang" when="Klik Kirim ulasan tanpa bintang" img="/screens/pesanan-ulasan-error.png" />
  <StateCard name="6.4 Sudah diulas" when="Ulasan terkirim" img="/screens/pesanan-sudah-diulas.png" />
  <StateCard name="6.5 Lebih dari 1 produk" when="Baru 1 produk yang diulas" img="/screens/pesanan-ulasan-banyak-produk.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Pesanan | Ke Beranda, [modal masuk](/akun/masuk) terbuka |
| Klik Lihat detail | Ke detail pesanan |
| Klik Bayar sekarang | Popup Midtrans terbuka |
| Pembayaran berhasil | Detail pesanan Dikemas, toast "Pembayaran berhasil" |
| Konfirmasi Batalkan pesanan | Tetap di detail, status jadi Dibatalkan, toast "Pesanan dibatalkan" |
| Konfirmasi Pesanan diterima | Ke detail pesanan Selesai, toast "Pesanan selesai" |
| Kirim ulasan | Modal tutup, toast "Ulasan terkirim" |
| Klik Beli lagi | Ke [Keranjang](/toko/keranjang) |
| Klik Lihat produk (1.2) | Ke daftar [Produk](/toko/produk) |

## Edge case

| Kasus | Penanganan |
|---|---|
| Bintang belum dipilih | Ulasan tidak terkirim, pesan merah "Pilih bintang dulu." di sebelah bintang |
| Beli lagi, semua produk habis | Toast "Produk sedang habis", tetap di halaman |
| Produk sudah dihapus admin | Tetap tampil di pesanan dan bisa diulas, ulasannya tidak tampil di toko |
| Dikemas, lewat batas kirim | Teks jadi "Pengiriman terlambat" (kuning), di bawahnya "Hubungi admin untuk menanyakan pesananmu." Status tetap Dikemas |
| Lama kirim dari kurir kosong (`etd` = "-") | Teks jadi "Paket dalam perjalanan", tanpa tanggal |
| Data lacak belum ada | Tampil "Data lacak belum tersedia" |
| Paket sudah sampai, tapi data kurir belum masuk | Tombol Pesanan diterima tetap muncul mulai hari pertama estimasi tiba (4.2) |
| Pembayaran masuk tepat saat batas 24 jam | Ikut status dari Midtrans |

## Keputusan terbuka

- [ ] Voucher hadiah di pesanan Selesai (state 5.2), dibahas bareng modul Voucher
- [ ] Pembatalan dan refund setelah dibayar (setelah MVP)
- [ ] Upload foto di ulasan (setelah MVP)

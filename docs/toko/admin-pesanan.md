# Pesanan

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

<p class="lead">Admin memproses pesanan toko: kemas barang, atur jadwal jemput kurir, lalu cetak label. Resi dibuat otomatis lewat RajaOngkir (Komerce), status pengiriman berubah sendiri.</p>

## Alur pesanan

| Status | Artinya | Yang dilakukan admin | Pindah status saat |
|---|---|---|---|
| **Belum bayar** | Pesanan dibuat, belum dibayar | Tidak ada. Bisa dibatalkan | Pembayaran berhasil |
| **Perlu dikemas** | Sudah dibayar | Kemas barang, klik **Atur pengiriman** | Resi berhasil dibuat |
| **Menunggu pickup** | Resi sudah ada, menunggu kurir | Klik **Cetak label**, tempel di paket | Kurir mengambil paket |
| **Dikirim** | Paket dibawa kurir | Tidak ada. Hubungi pembeli kalau lewat estimasi | Pembeli klik Pesanan diterima, atau otomatis 3 hari setelah paket sampai |
| **Selesai** | Pesanan diterima | - | - |
| **Dibatalkan** | Batal sebelum dibayar | - | - |

Pengiriman hanya **dijemput kurir**. Untuk [member](/toko/pesanan), Menunggu pickup tampil sebagai Dikemas.

## Daftar pesanan

| Bagian | Aturan |
|---|---|
| **Tab** | Semua, Belum bayar, Perlu dikemas, Menunggu pickup, Dikirim, Selesai, Dibatalkan. Tiap tab menampilkan jumlah |
| **Cari** | No. pesanan, nama pembeli, nama produk, atau no. resi |
| **Filter kurir** | Semua kurir, atau salah satu kurir |
| **Filter tanggal** | Dari tanggal pesanan dibuat. Pilihan: Hari ini, 7 hari terakhir, 30 hari terakhir, Bulan ini, Semua waktu (awal), atau pilih di kalender |
| **Export** | CSV atau PDF, mengikuti tab, pencarian, dan filter yang aktif |
| **Urutan awal** | Terbaru di atas |
| **Urutkan** | Hanya kolom Total. Klik sekali: kecil ke besar. Klik lagi: dibalik |
| **Pagination** | Disembunyikan kalau hanya 1 halaman |

| Kolom | Isi |
|---|---|
| **Pesanan** | Nama pembeli dan no. pesanan. Klik no. pesanan untuk buka detail |
| **Produk** | Produk pertama: foto, nama, variasi, jumlah. Lebih dari 1 produk: badge abu "+N produk lainnya" |
| **Total** | Total yang dibayar pembeli |
| **Kurir** | Kurir dan layanan |
| **Status** | Badge dan keterangan, lihat tabel di bawah |
| **Aksi** | Perlu dikemas: **Atur kirim**. Menunggu pickup: **Cetak label**. Lainnya: **Detail** |

| Status | Keterangan di bawah badge |
|---|---|
| Belum bayar | "Batal otomatis 29 Nov" (merah) |
| Perlu dikemas | "Kirim sebelum 30 Nov" (oranye). Lewat batas: "Lewat batas kirim" (merah) |
| Menunggu pickup | "Pickup 30 Nov, 09.00" |
| Dikirim | No. resi |
| Selesai | "Diterima 2 Des" |
| Dibatalkan | Tidak dibayar, Dibatalkan pembeli, atau Dibatalkan admin |

## Detail pesanan

| Kartu | Isi |
|---|---|
| **Status pesanan** | No. pesanan, status, keterangan, tombol utama, dan langkah status |
| **Produk** | Semua produk (foto, nama, variasi, SKU, harga, jumlah), subtotal, ongkir, diskon voucher, total, metode dan waktu bayar. Diskon hanya tampil kalau pakai voucher |
| **Alamat pengiriman** | Penerima, No. HP, alamat, tombol Hubungi via WhatsApp |
| **Kurir** | Layanan dan estimasi. Setelah resi dibuat: layanan, no. resi (ada ikon salin), dan lacak paket. Tidak tampil di Dibatalkan |

Lacak paket menampilkan 3 kejadian terbaru. **Lihat semua riwayat** membuka sisanya di tempat.

### Keterangan status

| State | Judul | Keterangan | Asal tanggal | Tombol |
|---|---|---|---|---|
| 2.1 | Belum bayar | Batal otomatis 29 Nov 2026, 10.12 | Waktu pesan + 24 jam | Batalkan pesanan |
| 3.1 | Perlu dikemas | Kirim sebelum 30 Nov 2026 | Waktu bayar + 2 hari | **Atur pengiriman** |
| 3.2 | Perlu dikemas | Lewat batas kirim 30 Nov 2026 (merah) | Sama dengan 3.1 | **Atur pengiriman** |
| 4.1 | Menunggu pickup | Dijemput kurir 30 Nov 2026, 09.00 | Jadwal yang dipilih admin | **Cetak label** |
| 5.1 | Dikirim | Estimasi tiba 2–3 Des 2026 | Tanggal dikirim + `etd` | - |
| 5.2 | Dikirim | Lewat estimasi tiba 3 Des 2026 (oranye) | Tanggal terakhir di 5.1 | - |
| 5.3 | Dikirim | Paket sampai, selesai otomatis 5 Des 2026, 11.20 | Waktu paket sampai + 3 hari | - |
| 6.1 | Selesai | Diterima pembeli 2 Des 2026, 15.30 | Waktu pembeli klik Pesanan diterima | - |
| 6.2 | Selesai | Selesai otomatis 5 Des 2026, 11.20 | Waktu sistem menyelesaikan | - |
| 7.1 | Dibatalkan | Tidak dibayar sampai 29 Nov 2026, 10.12 | Batas bayar | - |
| 7.2 | Dibatalkan | Dibatalkan pembeli 28 Nov 2026, 11.05 + alasan | Waktu pembeli membatalkan | - |
| 7.3 | Dibatalkan | Dibatalkan admin 28 Nov 2026, 11.05 + alasan | Waktu admin membatalkan | - |

`etd` adalah lama kirim dari RajaOngkir, disimpan di pesanan saat checkout.

### Langkah status

Dipesan, Dibayar, Dikemas, Dikirim, Diterima. Pesanan batal hanya Dipesan dan Dibatalkan.

| Warna | Arti |
|---|---|
| Hijau, ikon centang | Sudah terjadi, tampil tanggal dan jam |
| Biru | Sedang berjalan |
| Abu | Belum sampai |
| Merah, ikon silang | Dibatalkan |

Dikemas selesai saat resi berhasil dibuat. Dikirim selesai saat kurir mengambil paket.

## Atur pengiriman

Satu modal untuk membuat resi sekaligus memesan jemput kurir.

| Bagian | Aturan |
|---|---|
| **Isi paket** | Semua produk di pesanan, supaya admin tidak salah kemas |
| **Tanggal jemput** | Wajib |
| **Jam jemput** | Wajib, paling cepat 90 menit dari sekarang |
| **Buat resi** | Berhasil: modal tutup, status jadi Menunggu pickup, no. resi tampil |
| **Gagal** | Modal tetap terbuka, pesan merah, tombol jadi **Coba lagi**. Status tetap Perlu dikemas |

| Penyebab gagal | Pesan |
|---|---|
| Error dari Komerce | "Resi gagal dibuat. Coba lagi beberapa menit lagi." |
| Saldo Komerce kurang | "Saldo Komerce tidak cukup untuk ongkir. Isi saldo dulu, lalu coba lagi." |

Ongkir dipotong dari saldo Komerce, jadi saldo harus diisi dulu di dashboard Komerce.

## Batalkan pesanan

Hanya pesanan **Belum bayar** yang bisa dibatalkan.

| Bagian | Aturan |
|---|---|
| **Alasan** | Wajib: Stok habis, Harga atau data produk salah, Permintaan pembeli, Lainnya |
| **Lainnya** | Muncul kolom teks, wajib diisi, maks. 100 karakter |
| **Alasan belum dipilih** | "Pilih alasan dulu." |
| **Lainnya tanpa teks** | "Tulis alasannya dulu." |
| **Setelah batal** | Stok dan voucher kembali. Pembeli bisa melihat alasannya di [detail pesanan](/toko/pesanan#batalkan-pesanan) |

::: warning Setelah MVP
Pembatalan dan refund untuk pesanan yang sudah dibayar **belum dibuat**.
:::

## Integrasi RajaOngkir (Komerce)

| Kapan | Endpoint | Yang disimpan / dipakai |
|---|---|---|
| Checkout | [Calculate](https://rajaongkir.com/docs/delivery-order-api/calculate) | Ongkir, layanan, `etd` |
| Klik Buat resi (1) | [`POST /order/api/v1/orders/store`](https://rajaongkir.com/docs/delivery-order-api/Store_order/store_order) | `order_no`. Butuh berat dan ukuran paket dari [Produk](/toko/admin-produk) |
| Klik Buat resi (2) | [`POST /order/api/v1/pickup/request`](https://rajaongkir.com/docs/delivery-order-api/pickup_order) | Kirim tanggal, jam, dan `order_no`. Dapat `awb` (no. resi) |
| Klik Cetak label | [`POST /order/api/v1/orders/print-label`](https://rajaongkir.com/docs/delivery-order-api/label_order) | File label dari Komerce |
| Kurir memperbarui status | [Webhook](https://rajaongkir.com/docs/delivery-order-api/webhook) | `order_no`, `cnote` (no. resi), `status` |
| Tampilkan lacak paket | [History AWB](https://www.rajaongkir.com/docs/delivery-order-api/history_awb) | `history[]`: keterangan, tanggal, status |
| Pastikan paket sampai | [Tracking AWB](https://rajaongkir.com/docs/shipping-cost/tracking) | `delivered`, `pod_date`, `pod_time`, `pod_receiver` |

| Status webhook | Di aplikasi |
|---|---|
| Diajukan | Tetap Menunggu pickup |
| Dijemput, Dikirim | Dikirim. Tanggal pertama masuk jadi tanggal dikirim |
| Selesai | Cek Tracking AWB. Kalau `delivered` = true, tampilkan Paket sampai (5.3). **Jangan langsung jadi Selesai** |
| Dibatalkan | Lihat [Keputusan terbuka](#keputusan-terbuka) |

::: warning Tes dulu di sandbox
Dokumentasi Komerce tidak menjelaskan arti tiap status webhook. Pastikan "Selesai" memang berarti paket sudah diterima, dan cek apakah Tracking AWB bisa membaca resi dari Komerce.
:::

Buat fungsi Buat resi menerima **daftar pesanan** dari awal, walau sekarang isinya 1. Nanti dipakai untuk proses banyak pesanan sekaligus.

## Komponen

| Bagian | Pakai |
|---|---|
| Tab, dropdown, pagination, modal, date picker | Komponen bawaan Preline |
| Ikon | [Lucide](https://lucide.dev/icons/): `search`, `calendar`, `download`, `chevron-down`, `chevron-left`, `chevron-right`, `chevrons-up-down`, `check`, `x`, `copy` |

## Activity diagram

Alur dari pembayaran berhasil sampai pesanan selesai.

<DrawioViewer src="/diagram/pesanan-admin.drawio" />

## State

Nomor sama dengan section di file FigCraft.

**1. Daftar pesanan**

<StateGrid>
  <StateCard name="1.1 Semua" when="Halaman dibuka" img="/screens/admin-pesanan.png" />
  <StateCard name="1.2 Belum bayar" when="Klik tab Belum bayar" img="/screens/admin-pesanan-belum-bayar.png" />
  <StateCard name="1.3 Perlu dikemas" when="Klik tab Perlu dikemas" img="/screens/admin-pesanan-perlu-dikemas.png" />
  <StateCard name="1.4 Menunggu pickup" when="Klik tab Menunggu pickup" img="/screens/admin-pesanan-menunggu-pickup.png" />
  <StateCard name="1.5 Dikirim" when="Klik tab Dikirim" img="/screens/admin-pesanan-dikirim.png" />
  <StateCard name="1.6 Selesai" when="Klik tab Selesai" img="/screens/admin-pesanan-selesai.png" />
  <StateCard name="1.7 Dibatalkan" when="Klik tab Dibatalkan" img="/screens/admin-pesanan-dibatalkan.png" />
  <StateCard name="1.8 Export" when="Klik Export" img="/screens/admin-pesanan-export.png" />
  <StateCard name="1.9 Kosong" when="Belum ada pesanan" img="/screens/admin-pesanan-kosong.png" />
  <StateCard name="1.10 Tidak ada hasil" when="Pencarian atau filter tidak cocok" img="/screens/admin-pesanan-tidak-ada-hasil.png" />
  <StateCard name="1.11 Pilih tanggal" when="Klik Semua waktu" img="/screens/admin-pesanan-pilih-tanggal.png" />
</StateGrid>

**2. Detail, Belum bayar**

<StateGrid>
  <StateCard name="2.1 Belum bayar" when="Pesanan belum dibayar" img="/screens/admin-pesanan-detail-belum-bayar.png" />
  <StateCard name="2.2 Batalkan pesanan" when="Klik Batalkan pesanan" img="/screens/admin-pesanan-batalkan.png" />
  <StateCard name="2.3 Alasan lainnya" when="Pilih Lainnya" img="/screens/admin-pesanan-batalkan-lainnya.png" />
  <StateCard name="2.4 Alasan belum dipilih" when="Klik Batalkan pesanan di modal" img="/screens/admin-pesanan-batalkan-error.png" />
</StateGrid>

**3. Detail, Perlu dikemas**

<StateGrid>
  <StateCard name="3.1 Perlu dikemas" when="Sudah dibayar" img="/screens/admin-pesanan-detail.png" />
  <StateCard name="3.2 Telat" when="Lewat batas kirim" img="/screens/admin-pesanan-detail-telat.png" />
  <StateCard name="3.3 Atur pengiriman" when="Klik Atur pengiriman" img="/screens/admin-pesanan-atur-kirim.png" />
  <StateCard name="3.4 Resi gagal dibuat" when="Klik Buat resi, error dari Komerce" img="/screens/admin-pesanan-atur-kirim-gagal.png" />
  <StateCard name="3.5 Saldo tidak cukup" when="Klik Buat resi, saldo Komerce kurang" img="/screens/admin-pesanan-atur-kirim-saldo.png" />
</StateGrid>

**4. Detail, Menunggu pickup**

<StateGrid>
  <StateCard name="4.1 Menunggu pickup" when="Resi sudah dibuat" img="/screens/admin-pesanan-detail-pickup.png" />
  <StateCard name="4.2 Label" when="Klik Cetak label. Hanya contoh, tampilan asli dari Komerce" img="/screens/admin-pesanan-label.png" />
</StateGrid>

**5. Detail, Dikirim**

<StateGrid>
  <StateCard name="5.1 Di perjalanan" when="Paket sudah diambil kurir" img="/screens/admin-pesanan-detail-dikirim.png" />
  <StateCard name="5.2 Lewat estimasi" when="Paket belum tercatat sampai" img="/screens/admin-pesanan-detail-lewat-estimasi.png" />
  <StateCard name="5.3 Paket sampai" when="Menunggu konfirmasi pembeli" img="/screens/admin-pesanan-detail-sampai.png" />
</StateGrid>

**6. Detail, Selesai**

<StateGrid>
  <StateCard name="6.1 Dikonfirmasi pembeli" when="Pembeli klik Pesanan diterima" img="/screens/admin-pesanan-detail-selesai.png" />
  <StateCard name="6.2 Selesai otomatis" when="3 hari setelah paket sampai" img="/screens/admin-pesanan-detail-selesai-otomatis.png" />
</StateGrid>

**7. Detail, Dibatalkan**

<StateGrid>
  <StateCard name="7.1 Tidak dibayar" when="Lewat 24 jam" img="/screens/admin-pesanan-detail-dibatalkan.png" />
  <StateCard name="7.2 Dibatalkan pembeli" when="Pembeli membatalkan" img="/screens/admin-pesanan-detail-dibatalkan-pembeli.png" />
  <StateCard name="7.3 Dibatalkan admin" when="Admin membatalkan" img="/screens/admin-pesanan-detail-dibatalkan-admin.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik no. pesanan / Detail / Atur kirim | Ke detail pesanan |
| Buat resi berhasil | Tetap di detail, status jadi Menunggu pickup |
| Klik Cetak label | Label terbuka di tab baru |
| Konfirmasi Batalkan pesanan | Tetap di detail, status jadi Dibatalkan |
| Klik Hubungi via WhatsApp | Buka `wa.me/[nomor pembeli]` di tab baru |

## Edge case

| Kasus | Penanganan |
|---|---|
| `etd` kosong atau "-" | Keterangan 5.1 jadi "Paket sedang di perjalanan", tanpa tanggal |
| Order sudah dibuat, tapi jemput kurir gagal | Coba lagi memakai `order_no` yang sama, supaya order tidak dobel |
| Webhook terlambat atau tidak masuk | Sistem mengecek status resi secara berkala |
| Paket sampai, tapi kurir tidak mencatat | Pembeli tetap bisa klik [Pesanan diterima](/toko/pesanan#pesanan-diterima) mulai hari pertama estimasi tiba. Pesanan tidak selesai otomatis |
| Lewat batas kirim | Hanya peringatan, pesanan tidak batal otomatis |
| Label perlu dicetak ulang | Selama masih Menunggu pickup, klik Cetak label lagi |
| Pembayaran masuk saat admin membatalkan | Ikut status dari Midtrans |

## Keputusan terbuka

- [ ] Kurir tidak datang menjemput: cara mengubah jadwal belum dirancang. Dev cek dulu apakah Komerce bisa menjadwalkan ulang
- [ ] Order dibatalkan dari sisi Komerce / kurir (status webhook Dibatalkan)
- [ ] Pembatalan dan refund setelah dibayar (setelah MVP)
- [ ] Proses banyak pesanan sekaligus: atur pengiriman dan cetak label (tahap 2)
- [ ] Notifikasi ke pembeli lewat email / WhatsApp

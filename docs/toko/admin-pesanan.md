# Pesanan <Badge type="info" text="Usulan" />

<p class="lead">Admin memproses pesanan toko seperti di Shopee: kemas, atur pengiriman, lalu cetak label. Resi dibuat otomatis lewat RajaOngkir (Komerce), status pengiriman berubah sendiri.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

::: tip Desain & prototype
Unduh file FigCraft di atas, buka di FigCraft, lalu tekan **Present** (Alt+Cmd+Enter / Alt+Ctrl+Enter). Pilih flow **Produk**, **Pesanan**, **Kategori produk**, atau **Pengaturan toko**. Tombol, tab, dan menu sidebar Toko bisa diklik.
:::


## Alur pesanan

```
Belum bayar → Perlu dikemas → Menunggu pickup → Dikirim → Selesai
                    │                │              │          │
          admin: Atur pengiriman   admin: Cetak   otomatis   otomatis
          (resi dibuat otomatis)   label, tempel  (webhook)  (webhook)
```

| Langkah | Siapa | Yang terjadi |
|---|---|---|
| **1. Bayar** | Pembeli | Status jadi *Perlu dikemas*. Kurir sudah dipilih saat checkout |
| **2. Atur pengiriman** | Admin | Pilih **Dijemput kurir** (tanggal + jam) atau **Antar ke agen**, lalu Konfirmasi |
| **3. Buat resi** | Sistem | Kirim order ke Komerce, dapat nomor resi (AWB), status *Menunggu pickup* |
| **4. Cetak label** | Admin | Label A6 berisi resi + barcode + alamat, ditempel di paket |
| **5. Serah paket** | Kurir | Kurir jemput / admin antar ke agen, barcode di-scan |
| **6. Update status** | Sistem | Webhook Komerce mengubah status ke *Dikirim*. Jadi *Selesai* saat pembeli klik **Pesanan diterima**, atau otomatis **3 hari** setelah kurir menandai paket sampai |

## Daftar & detail (ikut Shopee)

| Bagian | Isi |
|---|---|
| **Tab** | Semua · Belum bayar · Perlu dikemas · **Menunggu pickup** · Dikirim · Selesai · Dibatalkan, masing-masing dengan jumlah |
| **Cari** | No. pesanan, nama pembeli, nama produk, atau **no. resi** |
| **Filter** | Kurir dan rentang tanggal |
| **Baris** | Foto kecil produk, varian & jumlah, total, kurir, status + keterangan waktu |
| **Keterangan di bawah status** | Belum bayar: *Batal otomatis …* (merah). Perlu dikemas: *Kemas sebelum …* (oranye) / *Lewat batas kemas* (merah). Menunggu pickup: jadwal pickup atau *Antar ke agen*. Dikirim: no. resi. Selesai: tanggal diterima. Dibatalkan: alasan (*Tidak dibayar* / *Dibatalkan admin*) |
| **Aksi** | Perlu dikemas: **Atur kirim**. Menunggu pickup: **Cetak label**. Lainnya: **Lihat** |
| **Detail** | Status, produk & rincian harga, **catatan pembeli**, **riwayat pesanan** (waktu · kejadian · oleh), pengiriman, alamat + **Hubungi via WhatsApp**, pembayaran |

::: info Tidak masuk MVP
Aksi massal (atur kirim / cetak label sekaligus), tab Pengembalian & Pengiriman gagal (ditangani manual), chat di aplikasi.
:::

::: tip Integrasi
RajaOngkir (Komerce) **Delivery Order API**: buat order, request pickup, cetak label, lacak, batal, dan webhook status. Admin tidak mengetik resi manual.
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar pesanan" when="mcb-admin-toko · Pesanan" img="/screens/admin-pesanan.png" />
  <StateCard name="Detail: perlu dikemas" when="mcb-admin-toko · Pesanan" img="/screens/admin-pesanan-detail.png" />
  <StateCard name="Atur pengiriman (modal)" when="mcb-admin-toko · Pesanan" img="/screens/admin-pesanan-atur-kirim.png" />
  <StateCard name="Detail: menunggu pickup" when="mcb-admin-toko · Pesanan" img="/screens/admin-pesanan-detail-pickup.png" />
  <StateCard name="Label pengiriman A6" when="mcb-admin-toko · Pesanan" img="/screens/admin-pesanan-label.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/pesanan-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Tab Semua" when="Halaman dibuka" img="/screens/admin-pesanan.png" />
  <StateCard name="Tab Belum bayar" when="Batal otomatis jika lewat batas bayar" img="/screens/admin-pesanan-belum-bayar.png" />
  <StateCard name="Tab Perlu dikemas" when="Aksi Atur kirim, tampil batas kemas" img="/screens/admin-pesanan-perlu-dikemas.png" />
  <StateCard name="Tab Menunggu pickup" when="Aksi Cetak label" img="/screens/admin-pesanan-menunggu-pickup.png" />
  <StateCard name="Tab Dikirim" when="Tampil no. resi" img="/screens/admin-pesanan-dikirim.png" />
  <StateCard name="Tab Selesai" when="Tampil tanggal diterima" img="/screens/admin-pesanan-selesai.png" />
  <StateCard name="Tab Dibatalkan" when="Tampil alasan batal" img="/screens/admin-pesanan-dibatalkan.png" />
  <StateCard name="Perlu dikemas" when="Sudah dibayar" img="/screens/admin-pesanan-detail.png" />
  <StateCard name="Atur pengiriman" when="Klik Atur pengiriman" img="/screens/admin-pesanan-atur-kirim.png" />
  <StateCard name="Menunggu pickup" when="Resi sudah dibuat" img="/screens/admin-pesanan-detail-pickup.png" />
  <StateCard name="Label" when="Klik Cetak label" img="/screens/admin-pesanan-label.png" />
  <StateCard name="Detail · Belum bayar" when="Lihat pesanan yang belum dibayar" img="/screens/admin-pesanan-detail-belum-bayar.png" />
  <StateCard name="Detail · Dikirim" when="Resi + riwayat pengiriman" img="/screens/admin-pesanan-detail-dikirim.png" />
  <StateCard name="Detail · Selesai" when="Paket diterima pembeli" img="/screens/admin-pesanan-detail-selesai.png" />
  <StateCard name="Detail · Dibatalkan" when="Alasan batal, stok kembali" img="/screens/admin-pesanan-detail-dibatalkan.png" />
</StateGrid>

### Detail per status

| Status | Header | Pengiriman | Pembayaran | Aksi |
|---|---|---|---|---|
| Belum bayar | *Batal otomatis …* (merah) | Info: atur kirim setelah dibayar | Belum dibayar + batas bayar | Batalkan pesanan |
| Perlu dikemas | *Kemas sebelum …* (oranye) | Tombol **Atur pengiriman** | Lunas | Batalkan pesanan |
| Menunggu pickup | jadwal pickup | Resi otomatis + **Cetak label** | Lunas | Batalkan pesanan |
| Dikirim | tanggal kirim | Resi + salin, **riwayat pengiriman** (3 terbaru) + *Lihat semua riwayat* | Lunas | Cetak label (ulang) |
| Selesai | tanggal diterima | Resi, riwayat pengiriman (paket diterima di atas), *Lihat bukti pengiriman* jika kurir menyediakan | Lunas | — |
| Dibatalkan | tanggal & alasan batal | Tidak ada pengiriman | Tidak dibayar / refund | — |

Lacak paket tampil **langsung di card Pengiriman** seperti Shopee (tanpa tombol / modal), data dari tracking API Komerce. Stepper status mengikuti: selesai = hijau ✓, sekarang = biru ●, belum = abu, batal = merah ✕. **Riwayat pesanan** menampilkan semua kejadian terbaru di atas.

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik Atur kirim / Lihat di daftar | Ke Detail pesanan |
| Konfirmasi di modal | Tetap di Detail, resi muncul |
| Klik Cetak label | Buka label untuk dicetak |
| Klik Hubungi via WhatsApp | Buka wa.me/{nomor pembeli} di tab baru |

## Edge case

| Kasus | Penanganan |
|---|---|
| Komerce gagal membuat resi | Tampil pesan error, status tetap Perlu dikemas, bisa coba lagi |
| Pickup tidak tersedia di area / kurir | Opsi Dijemput kurir nonaktif, pakai Antar ke agen |
| Kurir tidak datang | Admin bisa ajukan ulang jadwal pickup |
| Batalkan setelah resi dibuat | Batalkan juga order di Komerce |
| Webhook terlambat / gagal | Sistem cek status lacak berkala |
| Pesanan tidak dibayar sampai batas | Batal otomatis, stok kembali |
| Lewat batas kemas | Usulan: label merah *Terlambat*, belum batal otomatis di MVP |
| Pembeli tanpa nomor WhatsApp | Tombol WhatsApp disembunyikan |

## Keputusan terbuka

- [ ] **Pesanan dibatalkan admin** (belum dibahas): kapan boleh, refund kalau sudah dibayar, masih boleh batal setelah ada resi, notifikasi ke pembeli, voucher kembali atau hangus, stok kembali otomatis
- [ ] Batas waktu bayar (usulan 24 jam)
- [ ] Batas kemas setelah dibayar (usulan 2 hari)
- [ ] Apakah tracking API Komerce menyediakan bukti pengiriman (foto / nama penerima)?
- [ ] Biaya Komerce: potong saldo deposit atau tagihan?
- [ ] Notifikasi ke pembeli lewat apa (email / WhatsApp)?
- [ ] Kurir yang diaktifkan (diatur di Pengaturan toko)

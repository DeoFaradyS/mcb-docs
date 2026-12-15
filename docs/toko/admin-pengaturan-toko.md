# Pengaturan toko <Badge type="info" text="Usulan" />

<p class="lead">Admin mengatur data dasar toko yang dipakai di checkout, pengiriman, dan pesanan: alamat pengirim, kurir yang aktif, dan mode libur. Mengikuti menu Alamat Saya, Jasa Kirim, dan Mode Libur di Shopee.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

::: tip Desain & prototype
Unduh file FigCraft di atas, buka di FigCraft, lalu tekan **Present** (Alt+Cmd+Enter / Alt+Ctrl+Enter). Pilih flow **Produk**, **Pesanan**, **Kategori produk**, atau **Pengaturan toko**. Tombol, tab, dan menu sidebar Toko bisa diklik.
:::


## Isi pengaturan

| Bagian | Isi | Dipakai di |
|---|---|---|
| **Alamat pengirim** | Nama pengirim, no. HP, kode pos, provinsi, kota/kab, kecamatan, alamat lengkap | Hitung ongkir RajaOngkir, label pengiriman, jadwal pickup kurir |
| **Layanan kurir** | Checkbox **per kurir** (dicentang = muncul di checkout): JNE, SAP Express, J&T Express, SiCepat, IDExpress, Ninja Xpress, Lion Parcel, SPX Express (sesuai [daftar 3PL Komerce](https://rajaongkir.com/docs/delivery-order-api/getting_started/3pl), layanan Regular). Layanan, estimasi, dan ongkir diambil otomatis dari RajaOngkir | Pilihan kurir saat checkout |
| **Mode libur** | Toggle + pesan untuk pembeli | Checkout ditutup, banner di halaman Produk pembeli |

::: tip Terhubung ke halaman lain
Alamat dan layanan kurir dipakai [Pesanan](/toko/admin-pesanan) saat membuat resi lewat RajaOngkir (Komerce).
:::

::: info Aturan tetap sistem (tidak diatur admin)
Seperti di Shopee, penjual tidak bisa mengubah batas waktu pesanan. Nilainya diset dev di sistem:

- **Batas bayar 24 jam**: lewat dari itu pesanan dibatalkan otomatis.
- **Batas kemas 2 hari**: dipakai untuk label *Kemas sebelum / Lewat batas kemas* di [Pesanan](/toko/admin-pesanan).
- **Stok menipis ≤ 5**: dipakai untuk label oranye *menipis* di [Produk](/toko/admin-produk).

Pilihan **dijemput kurir** atau **antar ke agen** tidak diatur di sini. Opsinya muncul di modal Atur pengiriman sesuai yang tersedia dari Komerce untuk kurir dan area toko.
:::

::: info Tidak masuk MVP
Profil toko (pakai branding situs MCB), rekening bank (pakai payment gateway), banyak gudang / alamat, jam operasional, chat & balasan otomatis.
:::

## User Interface

<StateGrid>
  <StateCard name="Pengaturan toko" when="mcb-admin-toko · Pengaturan toko" img="/screens/admin-pengaturan-toko.png" />
</StateGrid>

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/admin-pengaturan-toko.png" />
  <StateCard name="Mode libur aktif" when="Toggle Mode libur dinyalakan, isi pesan" img="/screens/admin-pengaturan-toko-libur.png" />
  <StateCard name="Berhasil disimpan" when="Klik Simpan, semua isian valid (toast)" />
  <StateCard name="Isian kurang" when="Alamat / kontak kosong atau tidak ada layanan aktif" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik Simpan pengaturan | Tetap di halaman, toast berhasil |
| Tinggalkan halaman dengan perubahan belum disimpan | Konfirmasi dulu |

## Edge case

| Kasus | Penanganan |
|---|---|
| Alamat / nama / no. HP pengirim kosong | Simpan ditolak, checkout belum bisa dipakai |
| Semua kurir tidak dicentang | Simpan ditolak, minimal satu kurir dicentang |
| Kurir dinonaktifkan saat ada pesanan aktif | Pesanan lama tetap pakai kurir yang sudah dipilih |
| Mode libur aktif | Tombol beli & checkout nonaktif, pesanan yang sudah dibayar tetap diproses |

## Keputusan terbuka

- [ ] Dev cek ulang daftar kurir di akun Komerce (dokumentasi bisa berubah, Komerce akan menambah kurir). GoSend tidak dimasukkan karena hanya layanan Instant.
- [ ] Mode libur: perlu tanggal selesai otomatis atau dimatikan manual?
- [ ] Cek di API Komerce: apakah pickup / antar ke agen tersedia per kurir & area (untuk modal Atur pengiriman)?

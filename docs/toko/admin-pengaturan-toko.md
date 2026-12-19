# Pengaturan toko

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

<p class="lead">Admin mengatur alamat pengirim, kurir yang tampil di checkout, dan mode libur toko.</p>

## Isi pengaturan

### Alamat pengirim

Dipakai untuk hitung ongkir (RajaOngkir), label pengiriman, dan jadwal pickup kurir. **Semua wajib diisi.**

| Isian | Aturan |
|---|---|
| **Nama pengirim** | Teks |
| **No. HP** | Angka |
| **Provinsi, Kota/Kabupaten, Kecamatan** | Dropdown, berurutan |
| **Kode pos** | Diketik manual (satu kecamatan bisa punya beberapa kode pos) |
| **Alamat lengkap** | Textarea: nama jalan, nomor, RT/RW, patokan |

### Layanan kurir

| Isian | Aturan |
|---|---|
| **Daftar kurir** | Checkbox. Yang dicentang muncul di checkout. Minimal 1 |

Pilihan kurir: JNE, SAP Express, J&T Express, SiCepat, IDExpress, Ninja Xpress, Lion Parcel, SPX Express (layanan Regular, sesuai [daftar 3PL Komerce](https://rajaongkir.com/docs/delivery-order-api/getting_started/3pl)). Layanan, estimasi, dan ongkir diambil otomatis dari RajaOngkir.

### Mode libur

| Isian | Aturan |
|---|---|
| **Aktifkan mode libur** | Toggle. Tetap aktif sampai admin mematikannya sendiri |
| **Pesan untuk pembeli** | Textarea, opsional, selalu tampil. Muncul sebagai banner kuning di halaman toko pembeli: Daftar produk, Detail produk, Keranjang ([lihat contoh](/toko/produk#toko-libur)) |

Saat aktif:
- Pembeli tidak bisa beli atau checkout.
- Pesanan yang sudah dibayar tetap harus diproses.
- Kartu Mode libur berwarna kuning sebagai pengingat bahwa toko sedang tutup.

## Aturan tetap sistem

Tidak diatur admin, nilainya diset dev:

| Aturan | Nilai |
|---|---|
| **Batas bayar** | 24 jam, lewat itu pesanan batal otomatis |
| **Batas kemas** | 2 hari sejak dibayar, dipakai untuk label di [Pesanan](/toko/admin-pesanan) |
| **Stok menipis** | ≤ 5, dipakai untuk label di [Produk](/toko/admin-produk) |

Pilihan *dijemput kurir* atau *antar ke agen* muncul di modal Atur pengiriman pada [Pesanan](/toko/admin-pesanan), sesuai yang tersedia dari Komerce.

## User Interface

<StateGrid>
  <StateCard name="Pengaturan toko" when="mcb-admin-toko · Pengaturan toko" img="/screens/admin-pengaturan-toko.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/pengaturan-toko-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/admin-pengaturan-toko.png" />
  <StateCard name="Mode libur aktif" when="Toggle Aktifkan mode libur dinyalakan" img="/screens/admin-pengaturan-toko-libur.png" />
  <StateCard name="Error isian" when="Simpan dengan isian wajib kosong / tanpa kurir" img="/screens/admin-pengaturan-toko-error.png" />
  <StateCard name="Berhasil disimpan" when="Klik Simpan, semua isian valid (toast)" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik Simpan pengaturan | Tetap di halaman, toast "Pengaturan disimpan" |
| Tinggalkan halaman dengan perubahan belum disimpan | Konfirmasi dulu |

## Edge case

| Kasus | Penanganan |
|---|---|
| Isian alamat kosong | Pesan merah di bawah field, mis. "Nama pengirim wajib diisi" |
| Tidak ada kurir dicentang | Pesan merah di bawah daftar kurir: "Pilih minimal 1 kurir" |
| Mode libur aktif, pesan kosong | Boleh. Banner memakai teks bawaan "Toko sedang libur" |
| Kurir dimatikan saat ada pesanan aktif | Pesanan lama tetap pakai kurir yang sudah dipilih |

## Keputusan terbuka

- [ ] Dev cek ulang daftar kurir di akun Komerce (bisa bertambah). GoSend tidak dimasukkan karena hanya layanan Instant.
- [ ] Cek API Komerce: apakah pickup / antar ke agen tersedia per kurir & area.

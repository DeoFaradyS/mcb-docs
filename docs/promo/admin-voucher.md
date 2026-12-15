# Voucher <Badge type="info" text="Usulan" />

<p class="lead">Admin membuat voucher untuk potongan harga produk toko dan paket langganan. Versi MVP cukup 2 jenis: <b>Kode diskon</b> yang diketik pembeli, dan <b>Voucher hadiah</b> yang otomatis masuk ke akun setelah beli produk tertentu.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-promo.figcraft" />

::: tip Desain & prototype
Unduh file FigCraft di atas, buka di FigCraft, lalu tekan **Present**. Pilih flow **Promo: voucher**. Tombol + Tambah voucher, kartu Jenis voucher, Simpan, dan Batal bisa diklik.
:::

## Jenis voucher

| Jenis | Cara dapat | Berlaku untuk | Potongan |
|---|---|---|---|
| **Kode diskon** | Pembeli mengetik kode di [Keranjang](/toko/keranjang#voucher), [Checkout](/toko/checkout), atau bayar paket | Produk toko **atau** Paket langganan | Nominal atau Persentase |
| **Voucher hadiah** | Otomatis masuk ke [Voucher saya](/promo/voucher-saya) setelah pesanan produk pemicu **Selesai** | Paket langganan | Gratis paket |

## Aturan

| Aturan | Isi |
|---|---|
| Per transaksi | 1 voucher per transaksi, kode baru mengganti kode lama |
| Persentase | Wajib isi **Maks. potongan** |
| Min. pembelian | Opsional |
| Kuota | Total pemakaian. Habis = voucher berakhir walau periode belum selesai |
| Per member | Tiap member hanya bisa pakai 1x (aturan sistem, tidak diisi admin) |
| Periode | Mulai dan Berakhir (tanggal + jam) |

## Voucher hadiah

| Aturan | Isi |
|---|---|
| Cetakan vs milik member | Admin membuat **1 voucher (cetakan)**. Sistem membuat **voucher milik member** untuk tiap pesanan yang memenuhi syarat |
| Kapan dikirim | Saat pesanan **Selesai** (mencegah beli, ambil voucher, lalu batal) |
| Jumlah | 1 pesanan = 1 voucher, walau beli lebih dari 1 produk pemicu |
| Anti dijual lagi | Tanpa kode. Hanya muncul di Voucher saya pembeli; saat dipakai sistem cek pemilik = akun yang login |
| Masa berlaku | **Berlaku setelah diterima** (contoh 30 hari) |
| Dipakai | Paket langsung aktif tanpa bayar. Kalau masih langganan, masa aktif ditambah |

| Data (usulan untuk dev) | Isi |
|---|---|
| `vouchers` | Cetakan: jenis, berlaku untuk, tipe potongan, nilai, maks. potongan, min. pembelian, kuota, periode, produk pemicu, paket hadiah, masa berlaku |
| `member_vouchers` | Milik member: `member_id`, `voucher_id`, `order_id` asal, status (belum dipakai / dipakai / kedaluwarsa), `expired_at` |

## Isian form

| Kartu | Kode diskon | Voucher hadiah |
|---|---|---|
| **Jenis voucher** | Kode diskon | Voucher hadiah |
| **Informasi voucher** | Nama*, Kode*, Mulai*, Berakhir* | Nama*, Mulai dibagikan*, Berhenti dibagikan*, Berlaku setelah diterima* (hari) |
| **Pengaturan diskon** | Berlaku untuk* (Produk toko / Paket langganan), Nominal / Persentase, Diskon*, Maks. potongan* (persen), Min. pembelian, Kuota* | - |
| **Produk pemicu** | - | Chip produk + **+ Pilih produk** |
| **Hadiah** | - | Paket gratis* (paket + durasi), Kuota* |
| **Pratinjau** (kanan) | Tiket voucher seperti dilihat pembeli | Tiket voucher seperti dilihat pembeli |

## Status voucher

| Status | Kapan |
|---|---|
| **Akan datang** | Sebelum waktu Mulai |
| **Berjalan** | Di antara Mulai dan Berakhir, kuota masih ada |
| **Berakhir** | Lewat waktu Berakhir, atau kuota habis |

## User Interface

<StateGrid>
  <StateCard name="Daftar voucher" when="mcb-admin-promo · Voucher" img="/screens/admin-voucher.png" />
  <StateCard name="Tambah voucher" when="mcb-admin-promo · Voucher" img="/screens/admin-voucher-form.png" />
</StateGrid>

## State

<StateGrid>
  <StateCard name="Daftar" when="Klik menu Voucher" img="/screens/admin-voucher.png" />
  <StateCard name="Kode diskon" when="Klik + Tambah voucher" img="/screens/admin-voucher-form.png" />
  <StateCard name="Voucher hadiah" when="Pilih jenis Voucher hadiah" img="/screens/admin-voucher-hadiah.png" />
  <StateCard name="Berhasil disimpan" when="Klik Simpan voucher" img="/screens/admin-voucher-berhasil.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik + Tambah voucher | Form Tambah voucher, jenis Kode diskon terpilih |
| Klik kartu jenis | Isian form berganti sesuai jenis |
| Simpan voucher | Kembali ke Daftar + toast "Voucher berhasil ditambahkan" |
| Batal | Kembali ke Daftar tanpa menyimpan |

## Edge case

| Kasus | Penanganan |
|---|---|
| Kode voucher kosong atau sudah dipakai voucher lain | Simpan ditolak, pesan di bawah isian |
| Berakhir sebelum Mulai | Simpan ditolak |
| Persentase dipilih | Maks. potongan wajib diisi |
| Voucher hadiah tanpa produk pemicu | Simpan ditolak |
| Kuota habis | Status jadi Berakhir; untuk hadiah, pesanan berikutnya tidak dapat voucher |

## Setelah MVP

- Voucher khusus produk tertentu
- Tampilkan voucher di halaman produk / keranjang + tombol Klaim
- Maks. pemakaian per member yang bisa diatur admin
- Voucher hadiah berupa diskon (bukan gratis)

## Keputusan terbuka

- [ ] Member Elite dapat voucher gratis Pro: tambah masa, ganti paket, atau ditolak?
- [ ] Aturan kode voucher (panjang, huruf / angka) dan apakah harus unik selamanya
- [ ] Voucher yang sedang berjalan boleh diedit / dihapus? (Shopee: hanya bisa ubah waktu berakhir dan tambah kuota)
- [ ] Desain Edit dan Hapus voucher menyusul

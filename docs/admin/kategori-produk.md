# Kategori produk <Badge type="info" text="Usulan" />

<p class="lead">Admin mengelompokkan produk toko ke dalam kategori (mis. Sarung jempol, Mousepad, Merch). Setara <b>Kategori Toko</b> di Shopee / <b>Etalase</b> di Tokopedia. Kategori dipakai di form produk dan filter katalog toko customer.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-toko.figcraft" />

::: tip Desain & prototype
Unduh file FigCraft di atas, buka di FigCraft, lalu tekan **Present** (Alt+Cmd+Enter / Alt+Ctrl+Enter). Pilih flow **Produk**, **Pesanan**, **Kategori produk**, atau **Pengaturan toko**. Tombol, tab, dan menu sidebar Toko bisa diklik.
:::


## Struktur data

| Data | Isi | Catatan |
|---|---|---|
| **Kategori** | Nama (maks 30 karakter, unik), tampil (on/off), urutan | Satu produk punya satu kategori, dipilih di form produk |
| **Jumlah produk** | Dihitung otomatis | Bisa diklik, membuka Daftar produk dengan filter kategori itu |

| Bagian | Perilaku |
|---|---|
| **⋮⋮ Urutan** | Seret baris untuk mengatur urutan kategori. Berpengaruh ke: urutan filter kategori di halaman Produk pembeli, dan urutan pilihan di dropdown Kategori pada form produk |
| **Tampil** | Toggle. Off = kategori & filternya disembunyikan di toko, produk tetap ada |
| **Tambah / Edit** | Modal: Nama + Tampilkan di toko. Produk tidak dipilih di sini |
| **Hapus** | Selalu bisa. Jika masih dipakai produk, modal memberi peringatan singkat: produk tetap ada & tetap dijual, tapi jadi *Tanpa kategori* |

::: info Tidak masuk MVP
Kategori bertingkat, ikon / gambar kategori, kategori otomatis (Terlaris, Produk baru), atur produk dari halaman kategori.
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar kategori" when="mcb-admin-toko · Kategori produk (usulan)" img="/screens/admin-kategori-produk.png" />
  <StateCard name="Tambah kategori (modal)" when="mcb-admin-toko · Kategori produk (usulan)" img="/screens/admin-kategori-tambah.png" />
</StateGrid>

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-kategori-produk.png" />
  <StateCard name="Daftar kosong" when="Belum ada kategori" img="/screens/admin-kategori-kosong.png" />
  <StateCard name="Tambah" when="Klik + Tambah kategori" img="/screens/admin-kategori-tambah.png" />
  <StateCard name="Edit" when="Klik Edit" img="/screens/admin-kategori-edit.png" />
  <StateCard name="Hapus" when="Kategori tanpa produk" img="/screens/admin-kategori-hapus.png" />
  <StateCard name="Hapus berisi produk" when="Kategori masih dipakai produk, ada peringatan" img="/screens/admin-kategori-hapus-berisi.png" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik + Tambah kategori / Edit | Buka modal form, tetap di Daftar |
| Simpan / Batal | Tutup modal, kembali ke Daftar |
| Klik jumlah produk | Ke Daftar produk dengan filter kategori |

## Edge case

| Kasus | Penanganan |
|---|---|
| Nama sama dengan kategori lain | Ditolak, minta nama unik |
| Nama kosong / lebih dari 30 karakter | Tombol Simpan nonaktif |
| Hapus kategori yang masih punya produk | Boleh. Produknya jadi *Tanpa kategori* (tetap dijual, tidak muncul di filter kategori mana pun) |
| Kategori Tampil off | Produk di dalamnya tetap dijual, tapi filter kategori tidak muncul di toko |
| Ganti nama kategori | Otomatis berlaku untuk semua produk di kategori itu |

## Keputusan terbuka

- [ ] Produk boleh punya lebih dari satu kategori? (usulan: satu)

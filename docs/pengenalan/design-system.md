# Design system

<p class="lead">MCB memakai dua design system: satu untuk semua yang dilihat customer, satu untuk panel admin.</p>

| | MCB | Preline |
|---|---|---|
| **Dipakai di** | Landing + semua halaman customer | Panel admin |
| **File FigCraft** | `mcb-customer.figcraft` | `mcb-admin-<modul>.figcraft` (satu file per modul; komponen di `mcb-admin-umum`) |
| **Tampilan** | Gelap, aksen kuning, judul Chakra Petch, teks Inter | Terang, aksen biru, Inter |
| **Komponen** | Button, Input, Alert, Badge, Card, Navigation, dll. di file | Dari [Preline UI](https://preline.co) (template CMS) |

## Aturan

- Halaman customer **selalu** pakai komponen MCB.
- Halaman admin **selalu** pakai pola Preline. Komponen baru diambil dari frame admin yang sudah ada.
- Jangan campur komponen dua design system dalam satu halaman.
- Logo dan nama **Class Microboy** sama di keduanya.

## Halaman per design system

| Design system | Halaman |
|---|---|
| MCB | [Masuk & daftar](/auth/), Beranda, Kelas, Produk, Artikel, Kelas saya, Langganan, Pesanan, Profil, Keranjang, Checkout |
| Preline | [Login admin](/auth/admin), Dashboard, Kategori, Author, Video, Artikel, Paket, Member, Voucher, Transaksi, Kontak |

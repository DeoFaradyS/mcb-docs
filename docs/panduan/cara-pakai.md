# Cara pakai

## Untuk developer

1. Pilih fitur di menu kiri.
2. Tiap halaman berisi **User Interface → Activity diagram → State → Halaman & redirect → Edge case**.
3. Detail desain ada di **Figma**. Link ada di bagian atas tiap halaman.
4. Cek [Pembaruan](/pembaruan) untuk tahu apa yang baru berubah.
5. Mau coba prototype: klik **Unduh file FigCraft** di atas halaman, buka di FigCraft, lalu tekan **Present** dan pilih flow-nya.
6. Ada yang tidak jelas? Tanya designer, jangan ditebak.

## Arti ikon di menu kiri

| Ikon | Arti |
|---|---|
| <span class="sb-badge sb-ready" title="Ready to dev"></span> | Ready to dev: desain final, siap dikoding |
| <span class="sb-badge sb-design" title="Masih desain"></span> | Masih desain: jangan dikoding dulu |

Arahkan kursor ke ikon untuk melihat statusnya.

## Cara baca diagram

Activity diagram dengan 3 kolom (swimlane):

| Kolom | Isi |
|---|---|
| **Pengguna** | Apa yang dilakukan user |
| **Sistem** | Apa yang dicek atau diproses aplikasi |
| **Database** | Tabel yang dibaca atau ditulis |

| Bentuk | Arti |
|---|---|
| Kotak hijau bulat | Mulai / selesai |
| Kotak biru | Langkah |
| Belah ketupat kuning | Keputusan (Ya / Tidak) |
| Kotak merah | Error |
| Tabung ungu | Tabel database |

Diagram bisa di-zoom dan dibuka di draw.io lewat toolbar di bawah diagram.

## Untuk AI

- Semua halaman ada di folder `docs/` dalam format `.md`
- Ringkasan seluruh dokumentasi: [`/llms.txt`](/llms.txt)
- Nama tabel dan field di bagian **Data** masih usulan sampai dicocokkan dengan database asli

## Untuk yang mengubah dokumentasi

Setiap ada update, tambahkan satu baris di [Pembaruan](/pembaruan) pada tanggal hari itu: <Badge type="tip" text="Baru" /> <Badge type="warning" text="Ubah" /> atau <Badge type="danger" text="Hapus" />.

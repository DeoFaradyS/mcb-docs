# Cara pakai

## Untuk developer

1. Pilih fitur di menu kiri.
2. Tiap halaman berisi **User Interface → Activity diagram → State → Halaman & redirect → Edge case**.
3. Detail desain ada di **Figma**. Link ada di bagian atas tiap halaman.
4. Cek [Pembaruan](/pembaruan) untuk tahu apa yang baru berubah.
5. Mau coba prototype: klik **Unduh file FigCraft** di atas halaman, buka di FigCraft, lalu tekan **Present** dan pilih flow-nya.
6. Ada yang tidak jelas? Tanya designer, jangan ditebak.

## Arti status

| Status | Arti |
|---|---|
| <Badge type="info" text="Usulan" /> | Ide desain baru, minta masukan dev |
| <Badge type="info" text="Draft" /> | Masih dibahas, jangan dikoding |
| <Badge type="warning" text="Review" /> | Siap dicek dev |
| <Badge type="tip" text="Final" /> | Siap dikoding |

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

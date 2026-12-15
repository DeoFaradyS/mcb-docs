# Kelas <Badge type="info" text="Usulan" />

<p class="lead">Admin membuat kelas dan mengisi materinya dalam satu halaman. Satu kelas berisi banyak materi berurutan. Tiap materi boleh berisi video, teks, atau keduanya, ditambah lampiran file.</p>

<FeatureMeta :role="['Admin']" ds="Preline" file="/files/mcb-admin-kelas.figcraft" />

## Struktur konten

```
Kategori  →  Kelas  →  Materi (berurutan)
Shooting     Recoil Control M416   1. Pegangan & posisi jari   [Video]
                                   2. Pola recoil M416         [Video + Teks]
                                   3. Latihan training ground  [Video]
                                   4. Rangkuman & cheat sheet  [Teks + Lampiran]
```

| Data | Isi | Catatan |
|---|---|---|
| **Kategori** | Jenis skill PUBG: Shooting, Movement, Rotasi & Zona, Strategi Tim, Setting & Device | Dipakai bersama oleh Kelas dan Artikel |
| **Kelas** | Judul, deskripsi, kategori, tingkat, mentor, thumbnail, status | Pengganti menu *Modul* yang lama |
| **Materi** | Judul, video (opsional), teks (opsional), lampiran (opsional), preview gratis | Wajib ada **video atau teks**. Menggantikan *Video* dan *Artikel langganan* yang lama |
| **Artikel** | Tulisan publik untuk SEO | Selalu gratis, terpisah dari kelas |

::: tip Progres belajar
Materi video selesai otomatis saat ditonton sekitar 90%. Semua materi juga punya tombol **Tandai selesai**. Progres kelas = materi selesai ÷ total materi.
:::

::: info Menu admin berubah
Konten: ~~Modul, Author, Video, Artikel~~ → **Kelas, Kategori, Artikel, Mentor**
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar kelas" when="mcb-admin-kelas · Kelas (usulan)" img="/screens/admin-kelas.png" />
  <StateCard name="Tambah / edit kelas" when="mcb-admin-kelas · Kelas (usulan)" img="/screens/admin-kelas-form.png" />
  <StateCard name="Tambah materi (modal)" when="mcb-admin-kelas · Kelas (usulan)" img="/screens/admin-materi.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kelas-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Halaman dibuka" img="/screens/admin-kelas.png" />
  <StateCard name="Form kelas" when="Klik Tambah / Edit kelas" img="/screens/admin-kelas-form.png" />
  <StateCard name="Materi kosong" when="Klik + Tambah materi" img="/screens/admin-materi.png" />
  <StateCard name="Materi terisi" when="Video, teks, lampiran sudah diisi" img="/screens/admin-materi-terisi.png" />
  <StateCard name="Daftar kosong" when="Belum ada kelas" />
  <StateCard name="Hapus" when="Konfirmasi sebelum hapus kelas / materi" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik + Tambah kelas / Edit | Ke Form kelas |
| Simpan / Batal | Kembali ke Daftar kelas |
| Klik + Tambah materi / Edit materi | Buka modal materi |

## Edge case

| Kasus | Penanganan |
|---|---|
| Materi tanpa video dan teks | Tombol Simpan materi nonaktif |
| Kelas Terbit tanpa materi | Tidak bisa disimpan, minta tambah materi |
| Hapus kelas yang sedang dipelajari member | Usulan: hanya bisa diubah ke Draft, tidak dihapus |
| Hapus kategori / mentor yang masih dipakai | Ditolak, tampilkan jumlah kelas yang memakai |
| Ubah urutan materi | Progres member tetap, hanya urutan tampil yang berubah |

## Keputusan terbuka

- [ ] Paket langganan membuka semua kelas atau kelas tertentu?
- [ ] Urutan materi wajib (selesai dulu baru lanjut) atau bebas?
- [ ] Satu kelas: 1 mentor atau bisa lebih?
- [ ] Lampiran ikut terkunci langganan atau bebas diunduh saat materi preview gratis?
- [ ] Batas ukuran file: video (usulan 500 MB), lampiran (usulan 10 MB, PDF/JPG/PNG)
- [ ] Video diunggah ke server sendiri atau link (YouTube unlisted / Bunny / Vimeo)?
- [ ] Tingkat cukup 3 (Pemula, Menengah, Advanced)?

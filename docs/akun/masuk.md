# Masuk & daftar <Badge type="warning" text="Review" />

<p class="lead">Masuk dan daftar jadi satu, hanya lewat Google, dalam bentuk modal di atas halaman yang sedang dibuka. Email baru otomatis dibuatkan akun, email lama langsung masuk.</p>

<FeatureMeta :role="['Guest', 'Member']" flow ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Modal masuk" when="mcb-customer · Masuk" img="/screens/masuk.png" zoom />
  <StateCard name="Pilih akun Google" when="ilustrasi layar milik Google, tidak dibuat oleh dev" img="/screens/masuk-pilih-akun.png" zoom />
</StateGrid>

## Pemicu modal

| Aksi guest | Hasil |
|---|---|
| Klik **Masuk** di navbar | Modal masuk terbuka |
| Klik ikon keranjang | Modal masuk terbuka |
| Klik **Tambah ke keranjang** / **Beli sekarang** | Modal masuk terbuka |
| Buka URL halaman member (Pesanan, Kelas saya, dll.) | Ke Beranda dengan modal masuk terbuka |

::: info Navbar guest
Navbar guest hanya punya satu tombol **Masuk** (tidak ada tombol Daftar terpisah). Ikon keranjang tampil **tanpa badge** jumlah. Badge baru muncul setelah masuk.
:::

## Activity diagram

<DrawioViewer src="/diagram/masuk-google.drawio" />

## State

<StateGrid>
  <StateCard name="Modal masuk" when="Klik Masuk / keranjang / Beli" img="/screens/masuk.png" zoom />
  <StateCard name="Pilih akun" when="Layar milik Google" img="/screens/masuk-pilih-akun.png" zoom />
  <StateCard name="Gagal" when="Batal di Google, error, atau akun nonaktif" img="/screens/masuk-gagal.png" zoom />
</StateGrid>

## Pesan gagal

| Kasus | Judul alert | Isi |
|---|---|---|
| Batal / error Google | Gagal masuk | Masuk dibatalkan atau ada gangguan. Coba lagi. |
| Akun dinonaktifkan admin | Akun dinonaktifkan | Hubungi admin lewat WhatsApp untuk mengaktifkan lagi. |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Berhasil masuk dari modal | Tetap di halaman tadi, modal tertutup, aksi yang tadi diklik dilanjutkan (mis. produk masuk keranjang) |
| Tutup modal (X / klik luar / Esc) | Tetap di halaman tadi sebagai guest |
| Sesi lewat 24 jam | Masuk ulang |
| Keluar | Ke Beranda |

## Edge case

| Kasus | Penanganan |
|---|---|
| Akun lama (dulu daftar pakai email) | Masuk Google dengan email sama, data tetap |
| Tidak punya Gmail | Buat akun Google pakai email lama |
| Foto Google kosong | Avatar inisial nama |

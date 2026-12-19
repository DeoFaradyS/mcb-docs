# Profil

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Member mengubah foto, nama, dan nomor telepon. Tidak ada kata sandi karena masuk hanya lewat Google.</p>

## User Interface

<StateGrid>
  <StateCard name="Profil" when="mcb-customer · Profil" img="/screens/profil.png" />
</StateGrid>

## Isian

Isian wajib ditandai bintang **\*** di label.

| Isian | Wajib? | Aturan |
|---|---|---|
| Foto | Tidak | JPG / PNG, maks. 2 MB |
| Nama lengkap | Ya | 3–50 karakter |
| Email | Tidak bisa diubah | Field disabled (abu-abu, teks pudar) |
| Nomor telepon | Tidak | Lihat [format](#format-nomor-telepon). Dipakai otomatis di form alamat Checkout |

### Data dari Google

Terisi otomatis saat pertama login.

| Dari Google | Mengisi |
|---|---|
| Nama | Nama lengkap |
| Email | Email |
| Foto | Foto. Kosong: huruf pertama nama |

Google tidak memberi nomor telepon, jadi isian ini awalnya kosong. Nomor baru wajib di [form alamat Checkout](/toko/checkout#alamat).

### Format nomor telepon

Hanya nomor Indonesia. Berlaku juga di form alamat Checkout.

| Aturan | Isi |
|---|---|
| Tampilan | Awalan **+62** tetap, lalu ketik sisanya tanpa spasi. Contoh: 81234567890 |
| Panjang | 9–12 angka, diawali 8 |
| Diketik pakai 0 / 62 / +62 | Dirapikan otomatis jadi 812… |
| Ada spasi / tanda hubung | Dibuang saat disimpan |
| Disimpan | 6281234567890 |

### Nama di aplikasi

| Tempat | Yang tampil |
|---|---|
| Navbar | Kata pertama nama lengkap |
| Sidebar akun | Nama lengkap |
| Avatar tanpa foto | Huruf pertama nama |

## Cara kerja

| Aksi | Hasil |
|---|---|
| Klik Ganti foto | Foto tampil sebagai pratinjau, tersimpan setelah klik Simpan perubahan |
| Klik Simpan perubahan | Isian dicek. Ada yang salah: field merah + pesan, tidak disimpan |
| Klik Batal | Kembali ke data terakhir yang tersimpan |

## Activity diagram

<DrawioViewer src="/diagram/profil.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/profil.png" />
  <StateCard name="Error isian" when="Klik Simpan, ada isian salah" img="/screens/profil-error.png" />
</StateGrid>

## Pesan error

| Isian | Kasus | Pesan |
|---|---|---|
| Nama lengkap | Kosong | Nama lengkap wajib diisi. |
| Nama lengkap | Kurang dari 3 / lebih dari 50 karakter | Nama lengkap 3–50 karakter. |
| Nomor telepon | Format salah | Isi 9–12 angka setelah +62, diawali 8. |
| Foto | Lebih dari 2 MB | Foto lebih dari 2 MB. Pilih foto lain. |
| Foto | Bukan JPG / PNG | Format foto harus JPG atau PNG. |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Profil | Ke Beranda, modal masuk terbuka |
| Simpan berhasil | Tetap di Profil, toast "Profil disimpan", nama di navbar dan sidebar ikut berubah |

## Edge case

| Kasus | Penanganan |
|---|---|
| Nama lengkap panjang | Di sidebar dipotong dengan "…" |
| Upload foto gagal | Foto lama tetap, pesan error di bawah tombol Ganti foto |
| Nomor luar negeri | Belum didukung |

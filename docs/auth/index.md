# Masuk & daftar <Badge type="warning" text="Review" />

<p class="lead">Customer masuk dan daftar hanya lewat Google, dengan satu tombol yang sama. Email baru otomatis dibuatkan akun, email lama langsung masuk.</p>

<FeatureMeta :role="['Guest', 'Member']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<figure class="screen">
  <img src="/screens/masuk.png" alt="Masuk: judul MASUK, tombol Lanjutkan dengan Google, teks persetujuan" />
  <figcaption><b>Masuk</b> · mcb-new, halaman Authentication</figcaption>
</figure>

<figure class="screen">
  <img src="/screens/masuk-pilih-akun.png" alt="Pilih akun Google: daftar akun, Gunakan akun lain" />
  <figcaption><b>Pilih akun Google</b> · ilustrasi layar milik Google, tidak dibuat oleh dev</figcaption>
</figure>

## Activity diagram

<DrawioViewer src="/diagram/masuk-google.drawio" />

## State

<div class="states">
  <StateCard name="Default" when="Halaman dibuka" img="/screens/masuk.png" />
  <StateCard name="Pilih akun" when="Layar milik Google" img="/screens/masuk-pilih-akun.png" />
  <StateCard name="Gagal / dibatalkan" when="Batal di Google atau error" img="/screens/masuk-gagal.png" />
  <StateCard name="Akun nonaktif" when="Diblokir admin" img="/screens/masuk-nonaktif.png" />
</div>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka halaman member / klik Beli | Ke Masuk, lalu kembali ke halaman tadi |
| Sudah masuk, buka Masuk | Ke Beranda |
| Sesi lewat 24 jam | Masuk ulang |
| Keluar | Ke Beranda |

## Edge case

| Kasus | Penanganan |
|---|---|
| Akun lama (dulu daftar pakai email) | Masuk Google dengan email sama, data tetap |
| Tidak punya Gmail | Buat akun Google pakai email lama |
| Foto Google kosong | Avatar inisial nama |

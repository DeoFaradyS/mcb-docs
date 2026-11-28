# Masuk & daftar <Badge type="warning" text="Review" />

<p class="lead">Customer masuk dan daftar hanya lewat Google, dengan satu tombol yang sama. Email baru otomatis dibuatkan akun, email lama langsung masuk.</p>

<FeatureMeta :role="['Guest', 'Member']" flow ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Masuk" when="mcb-new · Authentication" img="/screens/masuk.png" zoom />
  <StateCard name="Pilih akun Google" when="ilustrasi layar milik Google, tidak dibuat oleh dev" img="/screens/masuk-pilih-akun.png" zoom />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/masuk-google.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/masuk.png" zoom />
  <StateCard name="Pilih akun" when="Layar milik Google" img="/screens/masuk-pilih-akun.png" zoom />
  <StateCard name="Gagal / dibatalkan" when="Batal di Google atau error" img="/screens/masuk-gagal.png" zoom />
  <StateCard name="Akun nonaktif" when="Diblokir admin" img="/screens/masuk-nonaktif.png" zoom />
</StateGrid>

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

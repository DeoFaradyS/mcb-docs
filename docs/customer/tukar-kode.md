# Tukar kode <Badge type="info" text="Draft" />

<p class="lead">Member memasukkan kode untuk mendapat akses paket atau diskon.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" figma="https://www.figma.com" />

## User Interface

<StateGrid>
  <StateCard name="Tukar kode" when="mcb-new · Redeem kode" img="/screens/redeem.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/redeem.png" />
  <StateCard name="Kode salah" when="Kode tidak ditemukan" />
  <StateCard name="Tidak berlaku" when="Sudah dipakai / kedaluwarsa" />
  <StateCard name="Berhasil" when="Kode diterima" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Tukar kode | Ke Masuk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Kode akses paket saat sudah langganan | Belum ditentukan |

## Keputusan terbuka

- [ ] Kode paket saat masih langganan: tambah masa atau ganti paket?

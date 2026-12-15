# Paket & langganan <Badge type="info" text="Draft" />

<p class="lead">Status langganan dan riwayat pembayaran, ganti paket, bayar, dan berhenti. Nama paket dan modul yang terbuka diatur client.</p>

<FeatureMeta :role="['Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

## User Interface

<StateGrid>
  <StateCard name="Langganan" when="mcb-customer · Langganan" img="/screens/langganan.png" />
  <StateCard name="Ganti paket" when="mcb-customer · Langganan" img="/screens/langganan-ganti.png" />
  <StateCard name="Pembayaran paket" when="mcb-customer · Langganan" img="/screens/langganan-pembayaran.png" />
  <StateCard name="Konfirmasi berhenti" when="mcb-customer · Langganan" img="/screens/langganan-berhenti.png" />
</StateGrid>

## Activity diagram

<DrawioViewer />

## State

<StateGrid>
  <StateCard name="Default" when="Punya paket aktif" img="/screens/langganan.png" />
  <StateCard name="Ganti paket" when="Pilih paket lain" img="/screens/langganan-ganti.png" />
  <StateCard name="Pembayaran paket" when="Pilih metode lalu bayar" img="/screens/langganan-pembayaran.png" />
  <StateCard name="Konfirmasi berhenti" when="Klik Berhenti" img="/screens/langganan-berhenti.png" />
  <StateCard name="Belum langganan" when="Member tanpa paket" />
  <StateCard name="Menunggu pembayaran" when="Tagihan belum dibayar" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Guest buka Langganan | Ke Masuk |

## Edge case

| Kasus | Penanganan |
|---|---|
| Bayar pakai QRIS / VA | Tidak bisa perpanjang otomatis, kirim tagihan baru |
| Ganti paket di tengah periode | Potongan sisa masa |
| Berhenti langganan | Akses tetap sampai akhir periode |

## Keputusan terbuka

- [ ] Pengingat sebelum masa habis (berapa hari, lewat apa)
- [ ] Rumus potongan sisa masa
- [ ] Alasan berhenti wajib diisi?

# Pesanan <Badge type="info" text="Usulan" />

<p class="lead">Admin memproses pesanan toko seperti di Shopee: kemas, atur pengiriman, lalu cetak label. Resi dibuat otomatis lewat RajaOngkir (Komerce), status pengiriman berubah sendiri.</p>

<FeatureMeta :role="['Admin']" ds="Preline" figma="https://www.figma.com" />

## Alur pesanan

```
Belum bayar → Perlu dikemas → Menunggu pickup → Dikirim → Selesai
                    │                │              │          │
          admin: Atur pengiriman   admin: Cetak   otomatis   otomatis
          (resi dibuat otomatis)   label, tempel  (webhook)  (webhook)
```

| Langkah | Siapa | Yang terjadi |
|---|---|---|
| **1. Bayar** | Pembeli | Status jadi *Perlu dikemas*. Kurir sudah dipilih saat checkout |
| **2. Atur pengiriman** | Admin | Pilih **Dijemput kurir** (tanggal + jam) atau **Antar ke agen**, lalu Konfirmasi |
| **3. Buat resi** | Sistem | Kirim order ke Komerce, dapat nomor resi (AWB), status *Menunggu pickup* |
| **4. Cetak label** | Admin | Label A6 berisi resi + barcode + alamat, ditempel di paket |
| **5. Serah paket** | Kurir | Kurir jemput / admin antar ke agen, barcode di-scan |
| **6. Update status** | Sistem | Webhook Komerce mengubah status ke *Dikirim* lalu *Selesai* |

::: tip Integrasi
RajaOngkir (Komerce) **Delivery Order API**: buat order, request pickup, cetak label, lacak, batal, dan webhook status. Admin tidak mengetik resi manual.
:::

## User Interface

<StateGrid>
  <StateCard name="Daftar pesanan" when="mcb-admin · Pesanan (usulan)" img="/screens/admin-pesanan.png" />
  <StateCard name="Detail: perlu dikemas" when="mcb-admin · Pesanan (usulan)" img="/screens/admin-pesanan-detail.png" />
  <StateCard name="Atur pengiriman (modal)" when="mcb-admin · Pesanan (usulan)" img="/screens/admin-pesanan-atur-kirim.png" />
  <StateCard name="Detail: menunggu pickup" when="mcb-admin · Pesanan (usulan)" img="/screens/admin-pesanan-detail-pickup.png" />
  <StateCard name="Label pengiriman A6" when="mcb-admin · Pesanan (usulan)" img="/screens/admin-pesanan-label.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/pesanan-admin.drawio" />

## State

<StateGrid>
  <StateCard name="Daftar" when="Tab per status + jumlah" img="/screens/admin-pesanan.png" />
  <StateCard name="Perlu dikemas" when="Sudah dibayar" img="/screens/admin-pesanan-detail.png" />
  <StateCard name="Atur pengiriman" when="Klik Atur pengiriman" img="/screens/admin-pesanan-atur-kirim.png" />
  <StateCard name="Menunggu pickup" when="Resi sudah dibuat" img="/screens/admin-pesanan-detail-pickup.png" />
  <StateCard name="Label" when="Klik Cetak label" img="/screens/admin-pesanan-label.png" />
  <StateCard name="Belum bayar" when="Tampil batas batal otomatis" />
  <StateCard name="Dibatalkan" when="Tidak dibayar / dibatalkan admin" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik Atur kirim / Lihat di daftar | Ke Detail pesanan |
| Konfirmasi di modal | Tetap di Detail, resi muncul |
| Klik Cetak label | Buka label untuk dicetak |

## Edge case

| Kasus | Penanganan |
|---|---|
| Komerce gagal membuat resi | Tampil pesan error, status tetap Perlu dikemas, bisa coba lagi |
| Pickup tidak tersedia di area / kurir | Opsi Dijemput kurir nonaktif, pakai Antar ke agen |
| Kurir tidak datang | Admin bisa ajukan ulang jadwal pickup |
| Batalkan setelah resi dibuat | Batalkan juga order di Komerce |
| Webhook terlambat / gagal | Sistem cek status lacak berkala |
| Pesanan tidak dibayar sampai batas | Batal otomatis, stok kembali |

## Keputusan terbuka

- [ ] Batas waktu bayar (usulan 24 jam)
- [ ] Pesanan Selesai otomatis berapa hari setelah Dikirim?
- [ ] Biaya Komerce: potong saldo deposit atau tagihan?
- [ ] Notifikasi ke pembeli lewat apa (email / WhatsApp)?
- [ ] Kurir yang diaktifkan (diatur di Pengaturan toko)

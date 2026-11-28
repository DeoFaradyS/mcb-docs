# Role & akses

MCB punya empat role. Paket langganan (Basic, Pro, Elite) **bukan role terpisah**, tapi status yang menempel di Member.

## Daftar role

| Role | Cara mendapat | Catatan |
|---|---|---|
| **Guest** | — | Belum masuk |
| **Member** | Daftar dengan Google atau email | Portal customer `/masuk` |
| **Member berlangganan** | Bayar paket atau redeem kode | Paket bisa berakhir, member tetap jadi Member |
| **Admin** | Dibuat oleh admin lain | Masuk lewat portal admin terpisah |

## Paket

| Paket | Akses |
|---|---|
| **Basic** | Modul tingkat Basic |
| **Pro** | Semua Basic + modul Pro |
| **Elite** | Semua Pro + modul Elite |

Modul yang terbuka untuk tiap paket diatur admin.

## Siapa bisa apa

| Fitur | Guest | Member | Langganan | Admin |
|---|:-:|:-:|:-:|:-:|
| Beranda, katalog kelas & produk, artikel publik | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-no"><Icon name="minus" /></span> |
| Tonton materi preview gratis | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-no"><Icon name="minus" /></span> |
| Tonton materi berbayar | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-yes"><Icon name="check" /></span> sesuai paket | <span class="icon-no"><Icon name="minus" /></span> |
| Keranjang, checkout, pesanan | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-no"><Icon name="minus" /></span> |
| Beli paket, redeem kode, profil | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-no"><Icon name="minus" /></span> |
| Kelas saya, ganti / berhenti paket | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-yes"><Icon name="check" /></span> | <span class="icon-no"><Icon name="minus" /></span> |
| Panel admin | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-no"><Icon name="minus" /></span> | <span class="icon-yes"><Icon name="check" /></span> |

::: tip Akses ditentukan backend
Tampilan boleh menyembunyikan tombol, tapi keputusan akses materi selalu dicek server.
:::

## Keputusan terbuka

- [ ] Guest boleh menonton preview tanpa masuk?
- [ ] Cara memindahkan member lama (Bulanan / Tahunan) ke Basic / Pro / Elite
- [ ] Member lama yang dulu masuk pakai email/password

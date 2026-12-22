# Detail kelas

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Isi kelas: daftar materi dan pemutar / bacaan. Materi preview bisa dibuka gratis, materi lain terbuka sesuai paket.</p>

## User Interface

<StateGrid>
  <StateCard name="Detail kelas" when="mcb-customer · Kelas" img="/screens/kelas-detail.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kelas-detail.drawio" />

## State

Nomor sama dengan section di file FigCraft.

<StateGrid>
  <StateCard name="2.1 Preview gratis" when="Belum langganan" img="/screens/kelas-detail.png" />
  <StateCard name="2.2 Materi terkunci" when="Belum langganan, klik materi bergembok" img="/screens/kelas-detail-terkunci.png" />
  <StateCard name="2.3 Video" when="Sudah langganan" img="/screens/kelas-detail-video.png" />
  <StateCard name="2.4 Teks" when="Materi teks saja" img="/screens/kelas-detail-teks.png" />
  <StateCard name="2.5 Teks + lampiran" when="Materi teks dengan lampiran" img="/screens/kelas-detail-teks-lampiran.png" />
  <StateCard name="2.6 Video + teks + lampiran" when="Materi campuran" img="/screens/kelas-detail-video-teks.png" />
  <StateCard name="2.7 Paket tidak mencakup" when="Punya paket, kelas ini tidak termasuk" img="/screens/kelas-detail-paket-lain.png" />
</StateGrid>

## Isi halaman

| Bagian | Aturan |
|---|---|
| Video | Tampil kalau materi punya video |
| Teks | Isi field **Teks** di admin, tampil di bawah video. Materi teks saja: hanya teks. Materi video saja: hanya video |
| Mentor | Foto + nama di panel materi, di bawah judul kelas. Tanpa foto: avatar inisial |

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Belum langganan klik materi terkunci | Materi tampil blur dengan gembok dan tombol beli paket (2.2) |
| Klik tombol beli paket (belum langganan) | Guest: modal masuk dulu. Lalu checkout paket yang disebut di tombol |
| Klik Ganti ke paket (2.7) | Ke Ganti paket, paket di tombol sudah terpilih |
| Pembayaran berhasil | Kembali ke kelas tadi, materi sudah terbuka |
| Klik Kembali / Batal di checkout atau Ganti paket | Kembali ke kelas tadi |
| Langganan klik materi | Materi dibuka (2.3–2.6) |

## Edge case

| Kasus | Penanganan |
|---|---|
| Guest klik materi preview gratis | Materi langsung terbuka, tanpa masuk |
| Paket habis | Sama dengan belum langganan: materi terkunci (2.2) |
| Paket tidak mencakup kelas ini | Materi terkunci dengan tombol ganti ke paket termurah yang mencakup kelas (2.7). Tombol membuka Ganti paket, sisa paket lama hangus setelah disetujui |
| Kelas masuk lebih dari satu paket | Keterangan menyebut semua paket, tombol memakai yang termurah |


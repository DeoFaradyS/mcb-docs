# Katalog kelas

<FeatureMeta :role="['Guest', 'Member', 'Langganan']" ds="MCB" file="/files/mcb-customer.figcraft" />

<p class="lead">Daftar kelas dengan pencarian, filter paket, dan urutan.</p>

## User Interface

<StateGrid>
  <StateCard name="Kelas" when="mcb-customer · Kelas" img="/screens/kelas.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/kelas-katalog.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Halaman dibuka" img="/screens/kelas.png" />
  <StateCard name="Dropdown kategori" when="Klik filter Kategori" img="/screens/kelas-dropdown-kategori.png" />
  <StateCard name="Dropdown urutkan" when="Klik Urutkan" img="/screens/kelas-dropdown-urutkan.png" />
  <StateCard name="Hasil kosong" when="Cari / filter tidak ketemu" img="/screens/kelas-tidak-ditemukan.png" />
  <StateCard name="Gagal muat" when="Server error" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| Klik kartu kelas | Ke [Detail kelas](/kelas/detail-modul) |

## Edge case

| Kasus | Penanganan |
|---|---|
| Halaman dibuka | Urutan default **Terbaru** |
| Filter tanpa hasil | Tombol reset filter |
| Kartu kelas | Tanpa badge paket. Paket disebut di Detail kelas yang terkunci, filter Paket tetap ada |


# Templat halaman

Salin isi di bawah untuk fitur baru. Setelah itu tambahkan halamannya di `sidebar` pada `docs/.vitepress/config.mts`.

````md
# Nama fitur

<FeatureMeta :role="['Guest', 'Member']" ds="MCB" figma="LINK_FIGMA" />

<p class="lead">Satu sampai dua kalimat tentang fitur ini.</p>

## User Interface

<StateGrid>
  <StateCard name="Nama layar" when="mcb-new · Nama halaman" img="/screens/nama-layar.png" />
</StateGrid>

## Activity diagram

<DrawioViewer src="/diagram/nama-file.drawio" />

## State

<StateGrid>
  <StateCard name="Default" when="Kapan muncul" img="/screens/nama-state.png" />
  <StateCard name="Error" when="Kapan muncul" />
</StateGrid>

## Halaman & redirect

| Kondisi | Hasil |
|---|---|
| ... | ... |

## Edge case

| Kasus | Penanganan |
|---|---|
| ... | ... |

## Keputusan terbuka

- [ ] ...
````

State tanpa `img` tampil sebagai kotak *Belum didesain*. `<DrawioViewer />` tanpa `src` tampil sebagai *Activity diagram belum dibuat*. Keputusan yang sudah diputuskan dipindah ke isi halaman (aturan, tabel, atau edge case), lalu dihapus dari **Keputusan terbuka**. Kalau daftarnya kosong, hapus bagiannya. Gambar layar disimpan di `docs/public/screens/`, file diagram di `docs/public/diagram/`.

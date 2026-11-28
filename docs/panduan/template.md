# Template halaman

Salin isi di bawah untuk fitur baru. Setelah itu tambahkan halamannya di `sidebar` pada `docs/.vitepress/config.mts`.

````md
# Nama fitur <Badge type="info" text="Draft" />

Satu kalimat tentang fitur ini.

<FeatureMeta :role="['Guest', 'Member']" figma="LINK_FIGMA" />

## Activity diagram

<DrawioViewer src="/diagram/nama-file.drawio" />

## Kondisi → Hasil

| Kondisi | Hasil | Pesan |
|---|---|---|
| ... | ... | `...` |
| Sukses | ... | — |

## Data

| Tabel | Aksi | Kapan |
|---|---|---|
| `nama_tabel` | Baca / Tulis | ... |

::: details Catatan
- Edge case
:::

::: details Checklist handover
- [ ] Diagram
- [ ] Kondisi → Hasil
- [ ] Link Figma
- [ ] Meeting handover
- [ ] Design QA
:::
````

File diagram disimpan di `docs/public/diagram/`.

# MCB Docs (VitePress)

Dokumentasi handover desain Class Microboy ke developer.

## Lihat di laptop
```bash
npm install
npm run docs:dev
```
Buka http://localhost:5173/mcb-docs/

## Struktur
- `docs/` → halaman (.md)
- `docs/public/diagram/` → file draw.io
- `docs/public/llms.txt` → ringkasan untuk AI
- `docs/.vitepress/config.mts` → menu atas dan sidebar
- `docs/panduan/template.md` → template halaman fitur baru

## Online (GitHub Pages)
1. Push ke repo GitHub publik bernama `mcb-docs`
2. Settings → Pages → Source: **GitHub Actions**
3. Website: `https://<username>.github.io/mcb-docs/`

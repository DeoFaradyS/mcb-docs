import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'id-ID',
  title: 'MCB Docs',
  description: 'Dokumentasi handover desain Class Microboy ke developer',
  // Nama repo GitHub. Ganti kalau nama repo berbeda.
  base: '/mcb-docs/',
  cleanUrls: true,
  lastUpdated: true,
  // File lama yang sudah diganti, tidak ikut dipublikasikan
  srcExclude: [
    'auth/**', 'paket.md', 'voucher.md', 'video.md', 'artikel.md', 'transaksi.md', 'profil.md', 'changelog.md',
    'pengenalan/**',
    'akun/**', 'kelas/**', 'langganan/**', 'toko/**', 'konten/**'
  ],

  themeConfig: {
    nav: [
      { text: 'Customer', link: '/customer/masuk' },
      { text: 'Admin', link: '/admin/masuk' },
      { text: 'Pembaruan', link: '/pembaruan' },
      { text: 'Figma', link: 'https://www.figma.com' }
    ],

    sidebar: [
      {
        text: 'Proyek',
        items: [
          { text: 'Ringkasan', link: '/' },
          { text: 'Hak akses', link: '/hak-akses' },
          { text: 'Pembaruan', link: '/pembaruan' }
        ]
      },
      {
        text: 'Customer',
        items: [
          { text: 'Masuk & daftar', link: '/customer/masuk' },
          { text: 'Beranda', link: '/customer/beranda' },
          { text: 'Katalog kelas', link: '/customer/katalog-kelas' },
          { text: 'Detail modul', link: '/customer/detail-modul' },
          { text: 'Kelas saya', link: '/customer/kelas-saya' },
          { text: 'Paket & langganan', link: '/customer/paket' },
          { text: 'Tukar kode', link: '/customer/tukar-kode' },
          { text: 'Produk', link: '/customer/produk' },
          { text: 'Keranjang', link: '/customer/keranjang' },
          { text: 'Pembayaran', link: '/customer/pembayaran' },
          { text: 'Pesanan', link: '/customer/pesanan' },
          { text: 'Artikel', link: '/customer/artikel' },
          { text: 'Profil', link: '/customer/profil' }
        ]
      },
      {
        text: 'Admin',
        items: [
          { text: 'Masuk', link: '/admin/masuk' },
          { text: 'Kelas', link: '/admin/kelas' }
        ]
      },
      {
        text: 'Toko',
        items: [
          { text: 'Produk', link: '/admin/produk' },
          { text: 'Pesanan', link: '/admin/pesanan' },
          { text: 'Kategori produk', link: '/admin/kategori-produk' },
          { text: 'Pengaturan toko', link: '/admin/pengaturan-toko' }
        ]
      },
      {
        text: 'Panduan',
        collapsed: true,
        items: [
          { text: 'Cara pakai', link: '/panduan/cara-pakai' },
          { text: 'Templat halaman', link: '/panduan/template' },
          { text: 'Daftar periksa', link: '/panduan/checklist' }
        ]
      }
    ],

    outline: { level: [2, 3], label: 'Di halaman ini' },
    docFooter: { prev: 'Sebelumnya', next: 'Berikutnya' },
    lastUpdated: { text: 'Terakhir diubah' },
    darkModeSwitchLabel: 'Tema',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Ke atas',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Cari', buttonAriaLabel: 'Cari' },
          modal: { noResultsText: 'Tidak ada hasil untuk', footer: { selectText: 'pilih', navigateText: 'navigasi', closeText: 'tutup' } }
        }
      }
    },
    footer: { message: 'Class Microboy · Dokumentasi handover desain' }
  }
})

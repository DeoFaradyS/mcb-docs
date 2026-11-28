import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'id-ID',
  title: 'MCB Docs',
  description: 'Dokumentasi handover desain Class Microboy ke developer',
  // Nama repo GitHub. Ganti kalau nama repo berbeda.
  base: '/mcb-docs/',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Pengenalan', link: '/' },
      { text: 'Fitur', link: '/auth/' },
      { text: 'Panduan', link: '/panduan/cara-pakai' },
      { text: 'Figma', link: 'https://www.figma.com' }
    ],

    sidebar: [
      {
        text: 'Pengenalan',
        items: [
          { text: 'Gambaran umum', link: '/' },
          { text: 'Role & akses', link: '/pengenalan/role' },
          { text: 'Daftar fitur', link: '/pengenalan/fitur' },
          { text: 'Istilah', link: '/pengenalan/istilah' }
        ]
      },
      {
        text: 'Fitur',
        items: [
          { text: 'Login', link: '/auth/' },
          { text: 'Daftar', link: '/auth/daftar' }
        ]
      },
      {
        text: 'Fitur lain',
        collapsed: true,
        items: [
          { text: 'Beli paket', link: '/paket' },
          { text: 'Redeem voucher', link: '/voucher' },
          { text: 'Tonton video', link: '/video' },
          { text: 'Baca artikel', link: '/artikel' },
          { text: 'Riwayat transaksi', link: '/transaksi' },
          { text: 'Profil', link: '/profil' }
        ]
      },
      {
        text: 'Panduan',
        collapsed: true,
        items: [
          { text: 'Cara pakai', link: '/panduan/cara-pakai' },
          { text: 'Template halaman', link: '/panduan/template' },
          { text: 'Checklist handover', link: '/panduan/checklist' }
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

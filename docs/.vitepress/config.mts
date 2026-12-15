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
    'pengenalan/**', 'customer/**', 'admin/**'
  ],

  themeConfig: {
    nav: [
      { text: 'Modul', link: '/#modul' },
      { text: 'Pembaruan', link: '/pembaruan' },
      { text: 'Figma', link: 'https://www.figma.com' }
    ],

    sidebar: [
      {
        text: 'Proyek',
        items: [
          { text: 'Ringkasan', link: '/' },
          { text: 'Pembagian modul', link: '/#modul' },
          { text: 'Hak akses', link: '/hak-akses' },
          { text: 'Pembaruan', link: '/pembaruan' }
        ]
      },
      {
        text: 'Konten',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Beranda', link: '/konten/beranda' },
            { text: 'Artikel', link: '/konten/artikel' }
          ] }
        ]
      },
      {
        text: 'Akun',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Masuk & daftar', link: '/akun/masuk' },
            { text: 'Profil', link: '/akun/profil' }
          ] },
          { text: 'Admin', items: [
            { text: 'Masuk admin', link: '/akun/admin-masuk' }
          ] }
        ]
      },
      {
        text: 'Kelas',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Katalog kelas', link: '/kelas/katalog' },
            { text: 'Detail modul', link: '/kelas/detail-modul' },
            { text: 'Kelas saya', link: '/kelas/kelas-saya' }
          ] },
          { text: 'Admin', items: [
            { text: 'Kelas', link: '/kelas/admin-kelas' }
          ] }
        ]
      },
      {
        text: 'Langganan',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Paket & langganan', link: '/langganan/paket' }
          ] }
        ]
      },
      {
        text: 'Toko',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Produk', link: '/toko/produk' },
            { text: 'Keranjang', link: '/toko/keranjang' },
            { text: 'Checkout', link: '/toko/checkout' },
            { text: 'Pesanan', link: '/toko/pesanan' }
          ] },
          { text: 'Admin', items: [
            { text: 'Produk', link: '/toko/admin-produk' },
            { text: 'Pesanan', link: '/toko/admin-pesanan' },
            { text: 'Kategori produk', link: '/toko/admin-kategori-produk' },
            { text: 'Pengaturan toko', link: '/toko/admin-pengaturan-toko' }
          ] }
        ]
      },
      {
        text: 'Promo',
        collapsed: false,
        items: [
          { text: 'Customer', items: [
            { text: 'Voucher & kode', link: '/promo/voucher-saya' }
          ] },
          { text: 'Admin', items: [
            { text: 'Voucher', link: '/promo/admin-voucher' }
          ] }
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

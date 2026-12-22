import { defineConfig } from 'vitepress'

// Status halaman di sidebar: 'ready' = siap dikoding, 'design' = masih didesain
const p = (text: string, link: string, status: 'ready' | 'design') => ({
  text: `${text}<span class="sb-badge sb-${status}" title="${status === 'ready' ? 'Ready to dev' : 'Masih desain'}" aria-label="${status === 'ready' ? 'Ready to dev' : 'Masih desain'}"></span>`,
  link
})

// Label role di sidebar (Customer / Admin)
const role = (name: string) => ({ text: `<span class="sb-role">${name}</span>`, items: [] })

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
    'pengenalan/fitur.md', 'pengenalan/hak-akses.md', 'pengenalan/istilah.md', 'pengenalan/role.md',
    'customer/**', 'admin/**'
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

      role('Customer'),
      { text: 'Konten', items: [
        p('Beranda', '/konten/beranda', 'ready'),
        p('Artikel', '/konten/artikel', 'ready')
      ] },
      { text: 'Akun', items: [
        p('Masuk & daftar', '/akun/masuk', 'ready'),
        p('Profil', '/akun/profil', 'ready')
      ] },
      { text: 'Kelas', items: [
        p('Katalog kelas', '/kelas/katalog', 'ready'),
        p('Detail kelas', '/kelas/detail-modul', 'ready'),
        p('Riwayat kelas', '/kelas/riwayat-kelas', 'ready')
      ] },
      { text: 'Langganan', items: [
        p('Paket & langganan', '/langganan/paket', 'ready')
      ] },
      { text: 'Toko', items: [
        p('Produk', '/toko/produk', 'design'),
        p('Keranjang', '/toko/keranjang', 'design'),
        p('Checkout', '/toko/checkout', 'design'),
        p('Pesanan', '/toko/pesanan', 'design')
      ] },
      { text: 'Promo', items: [
        p('Voucher & kode', '/promo/voucher-saya', 'design')
      ] },

      role('Admin'),
      { text: 'Akun', items: [
        p('Masuk admin', '/akun/admin-masuk', 'ready')
      ] },
      // Urutan ikut sidebar admin: Mentor, Kelas, Langganan, Toko, Promo, Konten
      { ...p('Mentor', '/mentor/admin-mentor', 'ready'), items: [] },
      { text: 'Kelas', items: [
        p('Kelas', '/kelas/admin-kelas', 'ready'),
        p('Kategori', '/kelas/admin-kategori-kelas', 'ready')
      ] },
      { text: 'Langganan', items: [
        p('Paket', '/langganan/admin-paket', 'ready'),
        p('Transaksi', '/langganan/admin-transaksi', 'ready'),
        p('Member', '/langganan/admin-member', 'ready')
      ] },
      { text: 'Toko', items: [
        p('Produk', '/toko/admin-produk', 'design'),
        p('Pesanan', '/toko/admin-pesanan', 'design'),
        p('Kategori', '/toko/admin-kategori-produk', 'ready'),
        p('Pengaturan toko', '/toko/admin-pengaturan-toko', 'ready')
      ] },
      { text: 'Promo', items: [
        p('Voucher', '/promo/admin-voucher', 'design')
      ] },
      { text: 'Konten', items: [
        p('Artikel', '/konten/admin-artikel', 'ready'),
        p('Kategori', '/konten/admin-kategori-artikel', 'ready'),
        p('Banner', '/konten/admin-banner', 'ready')
      ] },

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

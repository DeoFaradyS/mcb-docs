---
title: Ringkasan
---

# Apa itu Class Microboy?

<p class="lead">Class Microboy (MCB) adalah platform belajar PUBG Mobile berbasis langganan yang sekarang ditambah toko online. Member menonton materi dari Microboy dan mentor, memilih paket, dan bisa membeli produk fisik di tempat yang sama.</p>

<div class="stats">
  <div class="stat"><b>4</b><span>Role</span></div>
  <div class="stat"><b>6</b><span>Modul</span></div>
  <div class="stat"><b>14</b><span>Halaman fitur</span></div>
  <div class="stat"><b>2</b><span>Design system</span></div>
</div>

## Modul

Fitur dikelompokkan per urusan bisnis. Desain dan dokumentasi mengikuti pembagian yang sama: tiap modul punya folder sendiri (`konten/`, `akun/`, `kelas/`, `langganan/`, `toko/`, `promo/`), halaman admin diberi awalan `admin-`.

| Modul | Customer | Admin | Status |
|---|---|---|---|
| **Konten** | [Beranda](/konten/beranda), [artikel](/konten/artikel) | Artikel, kontak | Sudah ada |
| **Akun** | [Masuk Google](/akun/masuk), [profil](/akun/profil) | [Masuk admin](/akun/admin-masuk) | Sudah ada |
| **Kelas** | [Katalog kelas](/kelas/katalog), [detail modul](/kelas/detail-modul), [kelas saya](/kelas/kelas-saya) | [Kelas](/kelas/admin-kelas), kategori kelas, author, video | Redesign |
| **Langganan** | [Paket, bayar, ganti / berhenti](/langganan/paket) | Paket, transaksi langganan, member | Redesign |
| **Toko** | [Produk](/toko/produk), [keranjang](/toko/keranjang), [checkout](/toko/checkout), [pesanan](/toko/pesanan) | [Produk](/toko/admin-produk), [pesanan](/toko/admin-pesanan), [kategori produk](/toko/admin-kategori-produk), [pengaturan toko](/toko/admin-pengaturan-toko) | <Badge type="warning" text="Review" /> |
| **Promo** | [Voucher & kode](/promo/voucher-saya), pasang voucher di keranjang / checkout / bayar paket | [Voucher](/promo/admin-voucher) | <Badge type="warning" text="Review" /> |

::: info Kenapa Promo modul sendiri
Voucher dipakai oleh Toko (produk) dan Langganan (paket). Aturannya diatur dari satu tempat supaya tidak dobel.
:::

::: info Kelas dan Langganan dipisah
Kelas mengurus isi (materi). Langganan mengurus uang dan akses. Transaksi langganan dan pesanan toko juga terpisah.
:::

## Mulai dari sini

<div class="cards">
  <a class="card" href="/mcb-docs/hak-akses">
    <span class="card__icon"><Icon name="users" :size="20" /></span>
    <span class="card__title">Hak akses</span>
    <span class="card__desc">Siapa bisa memakai fitur apa.</span>
  </a>
  <a class="card" href="/mcb-docs/akun/masuk">
    <span class="card__icon"><Icon name="lock" :size="20" /></span>
    <span class="card__title">Masuk & daftar</span>
    <span class="card__desc">Customer pakai Google, admin pakai email di portal terpisah.</span>
  </a>
  <a class="card" href="/mcb-docs/langganan/paket">
    <span class="card__icon"><Icon name="package" :size="20" /></span>
    <span class="card__title">Paket & langganan</span>
    <span class="card__desc">Status, ganti paket, bayar, dan berhenti langganan.</span>
  </a>
  <a class="card" href="/mcb-docs/pembaruan">
    <span class="card__icon"><Icon name="news" :size="20" /></span>
    <span class="card__title">Pembaruan</span>
    <span class="card__desc">Catatan apa saja yang berubah di dokumentasi.</span>
  </a>
</div>

## Latar belakang

Aplikasi kelas **sudah berjalan**. Proyek ini berisi dua pekerjaan:

| Pekerjaan | Isi |
|---|---|
| **Redesign kelas** <Status type="berubah" /> | Tampilan baru, paket bertingkat, progress belajar, ganti dan berhenti langganan |
| **Ecommerce** <Status type="baru" /> | Katalog produk, keranjang, checkout, pesanan, pelacakan pengiriman |

::: tip Transaksi dipisah
Langganan kelas dan pembelian produk fisik adalah dua transaksi berbeda. Satu keranjang tidak berisi paket kelas sekaligus produk.
:::

## Role

| Role | Bisa apa |
|---|---|
| **Guest** | Lihat beranda, katalog kelas dan produk, artikel, preview gratis |
| **Member** | Belanja produk, beli paket, tukar kode, ubah profil |
| **Member berlangganan** | Semua akses Member + tonton materi sesuai paket |
| **Admin** | Kelola konten, paket, member, voucher, produk, dan pesanan |

## Sumber kebenaran

| Hal | Tempat |
|---|---|
| Desain customer (semua modul) | FigCraft `mcb-customer` · design system **MCB** (gelap, aksen kuning). Page dikelompokkan per modul |
| Desain admin | FigCraft, **satu file per modul** biar ringan: `mcb-admin-umum` (Dashboard + komponen sidebar, sumber utama), `mcb-admin-akun` (Login), `mcb-admin-kelas`, `mcb-admin-langganan` (Paket, Transaksi, Member), `mcb-admin-toko`, `mcb-admin-promo`, `mcb-admin-konten` · design system **Preline** (terang, aksen biru) |
| Alur, state, redirect, edge case | Dokumentasi ini |
| Keputusan & tugas | Notulen dan board PM |

::: warning Keputusan terbaru
Customer masuk dan daftar **hanya dengan Google**. Admin masuk lewat portal terpisah dengan email + kata sandi. Detail di [Masuk & daftar](/akun/masuk) dan [Masuk admin](/akun/admin-masuk).
:::

## Arti status

| Status | Arti |
|---|---|
| <Badge type="info" text="Draft" /> | Masih dibahas, jangan dikoding |
| <Badge type="warning" text="Review" /> | Siap dicek dev |
| <Badge type="tip" text="Final" /> | Siap dikoding |

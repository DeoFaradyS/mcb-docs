---
title: Ringkasan
---

# Apa itu Class Microboy?

<p class="lead">Class Microboy (MCB) adalah platform belajar PUBG Mobile berbasis langganan yang sekarang ditambah toko online. Member menonton materi dari Microboy dan mentor, memilih paket, dan bisa membeli produk fisik di tempat yang sama.</p>

<div class="stats">
  <div class="stat"><b>4</b><span>Role</span></div>
  <div class="stat"><b>5</b><span>Modul</span></div>
  <div class="stat"><b>14</b><span>Halaman fitur</span></div>
  <div class="stat"><b>2</b><span>Design system</span></div>
</div>

## Mulai dari sini

<div class="cards">
  <a class="card" href="/mcb-docs/hak-akses">
    <span class="card__icon"><Icon name="users" :size="20" /></span>
    <span class="card__title">Hak akses</span>
    <span class="card__desc">Siapa bisa memakai fitur apa.</span>
  </a>
  <a class="card" href="/mcb-docs/customer/masuk">
    <span class="card__icon"><Icon name="lock" :size="20" /></span>
    <span class="card__title">Masuk & daftar</span>
    <span class="card__desc">Customer pakai Google, admin pakai email di portal terpisah.</span>
  </a>
  <a class="card" href="/mcb-docs/customer/paket">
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
| Desain customer (landing + akun) | FigCraft `mcb-new` · design system **MCB** (gelap, aksen kuning) |
| Desain admin | FigCraft `mcb-admin` · design system **Preline** (terang, aksen biru) |
| Alur, state, redirect, edge case | Dokumentasi ini |
| Keputusan & tugas | Notulen dan board PM |

::: warning Keputusan terbaru
Customer masuk dan daftar **hanya dengan Google**. Admin masuk lewat portal terpisah dengan email + kata sandi. Detail di [Masuk & daftar](/customer/masuk) dan [Masuk admin](/admin/masuk).
:::

## Arti status

| Status | Arti |
|---|---|
| <Badge type="info" text="Draft" /> | Masih dibahas, jangan dikoding |
| <Badge type="warning" text="Review" /> | Siap dicek dev |
| <Badge type="tip" text="Final" /> | Siap dikoding |

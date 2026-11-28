---
title: Gambaran umum
---

# Apa itu Class Microboy?

<p class="lead">Class Microboy (MCB) adalah platform belajar PUBG Mobile berbasis langganan yang sekarang ditambah toko online. Member menonton materi dari Microboy dan mentor, memilih paket, dan bisa membeli produk fisik di tempat yang sama.</p>

<div class="stats">
  <div class="stat"><b>4</b><span>Role</span></div>
  <div class="stat"><b>6</b><span>Modul fitur</span></div>
  <div class="stat"><b>13</b><span>Fitur baru</span></div>
  <div class="stat"><b>6</b><span>Belum didesain</span></div>
</div>

## Mulai dari sini

<div class="cards">
  <a class="card" href="/mcb-docs/pengenalan/role">
    <span class="card__icon"><Icon name="users" :size="20" /></span>
    <span class="card__title">Role & akses</span>
    <span class="card__desc">Siapa saja penggunanya dan apa yang boleh dilakukan tiap role.</span>
  </a>
  <a class="card" href="/mcb-docs/pengenalan/fitur">
    <span class="card__icon"><Icon name="puzzle" :size="20" /></span>
    <span class="card__title">Daftar fitur</span>
    <span class="card__desc">Semua fitur per modul, lengkap dengan statusnya.</span>
  </a>
  <a class="card" href="/mcb-docs/pengenalan/istilah">
    <span class="card__icon"><Icon name="book" :size="20" /></span>
    <span class="card__title">Istilah</span>
    <span class="card__desc">Arti kelas, modul, materi, paket, dan istilah lain.</span>
  </a>
  <a class="card" href="/mcb-docs/auth/">
    <span class="card__icon"><Icon name="lock" :size="20" /></span>
    <span class="card__title">Login</span>
    <span class="card__desc">Portal customer (Google atau email) dan portal admin (email).</span>
  </a>
</div>

## Latar belakang

Aplikasi kelas **sudah berjalan**. Proyek ini berisi dua pekerjaan:

| Pekerjaan | Isi |
|---|---|
| **Redesign kelas** <Status type="berubah" /> | Tampilan baru, paket Basic / Pro / Elite, progress belajar, ganti dan berhenti langganan |
| **Ecommerce** <Status type="baru" /> | Katalog produk, keranjang, checkout, pesanan, pelacakan pengiriman |

::: tip Transaksi dipisah
Langganan kelas dan pembelian produk fisik adalah dua transaksi berbeda. Satu keranjang tidak berisi paket kelas sekaligus produk.
:::

## Role

| Role | Bisa apa |
|---|---|
| **Guest** | Lihat beranda, katalog kelas dan produk, artikel, preview gratis |
| **Member** | Belanja produk, beli paket, redeem kode, ubah profil |
| **Member berlangganan** | Semua akses Member + tonton materi sesuai paket |
| **Admin** | Kelola konten, paket, member, voucher, produk, dan pesanan |

## Sumber kebenaran

| Hal | Tempat |
|---|---|
| Tampilan, state layar, komponen | Figma (hasil export FigCraft) |
| Alur, aturan, pesan, data | Dokumentasi ini |
| Keputusan & tugas | Notulen dan board PM |

::: warning Keputusan terbaru
Portal customer dan admin **terpisah**. Customer masuk dengan Google atau email, admin hanya email. Detail ada di [Login](/auth/).
:::

## Arti status

| Status | Arti |
|---|---|
| <Badge type="info" text="Draft" /> | Masih dibahas, jangan dikoding |
| <Badge type="warning" text="Review" /> | Siap dicek dev |
| <Badge type="tip" text="Final" /> | Siap dikoding |

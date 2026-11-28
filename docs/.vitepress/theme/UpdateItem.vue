<script setup lang="ts">
import { withBase } from 'vitepress'

const props = defineProps<{
  title: string
  type: 'Baru' | 'Ubah' | 'Hapus'
  link?: string
}>()
const badge = { Baru: 'tip', Ubah: 'warning', Hapus: 'danger' }[props.type]
</script>

<template>
  <article class="upd__item">
    <div class="upd__title">{{ title }} <Badge :type="badge" :text="type" /></div>
    <div class="upd__body"><slot /></div>
    <a v-if="link" class="upd__link" :href="withBase(link)">Lihat halaman →</a>
  </article>
</template>

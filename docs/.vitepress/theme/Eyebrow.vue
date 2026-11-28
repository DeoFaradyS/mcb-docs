<script setup lang="ts">
// Label bagian kecil di atas judul halaman, seperti docs Tailwind.
// Diambil dari nama grup sidebar tempat halaman berada.
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

const { theme, frontmatter } = useData()
const route = useRoute()

const clean = (p: string) => p.replace(/\.html$/, '').replace(/\/$/, '') || '/'

const group = computed(() => {
  if (frontmatter.value.eyebrow) return frontmatter.value.eyebrow
  const sidebar = theme.value.sidebar as any[]
  const base = '/mcb-docs'
  const path = clean(route.path.replace(base, '') || '/')
  for (const g of sidebar ?? []) {
    for (const item of g.items ?? []) {
      if (item.link && clean(item.link) === path) return g.text
    }
  }
  return ''
})
</script>

<template>
  <p v-if="group" class="eyebrow">{{ group }}</p>
</template>

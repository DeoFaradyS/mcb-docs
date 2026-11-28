<script setup lang="ts">
import { withBase } from 'vitepress'
import { ImageOff } from 'lucide-vue-next'

defineProps<{
  name: string
  when?: string
  img?: string
  zoom?: boolean
}>()
</script>

<template>
  <figure class="state" :class="{ 'state--zoom': zoom }">
    <a v-if="img" :href="withBase(img)" target="_blank" rel="noopener" title="Buka ukuran penuh"><img :src="withBase(img)" :alt="name" loading="lazy" /></a>
    <div v-else class="state__empty">
      <ImageOff :size="20" :stroke-width="1.75" />
      <span>Belum didesain</span>
    </div>
    <figcaption>
      <b>{{ name }}</b>
      <span v-if="when">{{ when }}</span>
    </figcaption>
  </figure>
</template>

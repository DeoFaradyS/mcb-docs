<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  src: string
  name: string
  source?: string
}>()
</script>

<template>
  <figure class="screen">
    <a class="screen__frame" :href="withBase(src)" target="_blank" rel="noopener" title="Buka ukuran penuh">
      <img :src="withBase(src)" :alt="name" loading="lazy" />
    </a>
    <figcaption><b>{{ name }}</b><template v-if="source"> · {{ source }}</template></figcaption>
  </figure>
</template>

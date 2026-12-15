<script setup lang="ts">
import { Users, AppWindow, ArrowRight, ExternalLink, Download } from 'lucide-vue-next'
import { withBase } from 'vitepress'

// ds masih diterima supaya halaman lama tidak error, tapi tidak ditampilkan
defineProps<{
  role?: string[]
  ui?: string[]
  figma?: string
  file?: string
  ds?: string
  flow?: boolean
}>()
</script>

<template>
  <div class="fmeta">
    <template v-for="(r, i) in role" :key="r">
      <ArrowRight v-if="flow && i > 0" class="fmeta__arrow" :size="14" :stroke-width="2" />
      <span class="fmeta__badge"><Users :size="13" :stroke-width="2" /> {{ r }}</span>
    </template>
    <span v-for="u in ui" :key="u" class="fmeta__badge"><AppWindow :size="13" :stroke-width="2" /> {{ u }}</span>
    <a v-if="figma" class="fmeta__badge fmeta__badge--link" :href="figma" target="_blank" rel="noopener">
      Figma <ExternalLink :size="12" :stroke-width="2" />
    </a>
    <a v-if="file" class="fmeta__badge fmeta__badge--link" :href="withBase(file)" download>
      <Download :size="13" :stroke-width="2" /> Unduh FigCraft
    </a>
  </div>
</template>

<script setup lang="ts">
import { Users, AppWindow, Figma, ArrowRight, ExternalLink, Palette, Download } from 'lucide-vue-next'
import { withBase } from 'vitepress'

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
    <div v-if="role?.length" class="fmeta__item">
      <div class="fmeta__label"><Users :size="14" :stroke-width="2" /> Pengguna</div>
      <div class="fmeta__value">
        <template v-for="(r, i) in role" :key="r">
          <ArrowRight v-if="flow && i > 0" class="fmeta__arrow" :size="14" :stroke-width="2" />
          <span class="fmeta__chip">{{ r }}</span>
        </template>
      </div>
    </div>
    <div v-if="ui?.length" class="fmeta__item">
      <div class="fmeta__label"><AppWindow :size="14" :stroke-width="2" /> UI</div>
      <div class="fmeta__value">
        <span v-for="u in ui" :key="u" class="fmeta__chip">{{ u }}</span>
      </div>
    </div>
    <div v-if="ds" class="fmeta__item">
      <div class="fmeta__label"><Palette :size="14" :stroke-width="2" /> Design system</div>
      <div class="fmeta__value">
        <span class="fmeta__chip">{{ ds }}</span>
      </div>
    </div>
    <div v-if="figma" class="fmeta__item">
      <div class="fmeta__label"><Figma :size="14" :stroke-width="2" /> Desain</div>
      <div class="fmeta__value">
        <a class="fmeta__btn" :href="figma" target="_blank" rel="noopener">
          Buka di Figma <ExternalLink :size="13" :stroke-width="2" />
        </a>
      </div>
    </div>
    <div v-if="file" class="fmeta__item">
      <div class="fmeta__label"><Figma :size="14" :stroke-width="2" /> Desain</div>
      <div class="fmeta__value">
        <a class="fmeta__btn" :href="withBase(file)" download>
          Unduh file FigCraft <Download :size="13" :stroke-width="2" />
        </a>
      </div>
    </div>
  </div>
</template>

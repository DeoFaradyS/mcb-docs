<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ src: string }>()
const box = ref<HTMLElement | null>(null)
const failed = ref(false)
const VIEWER = 'https://viewer.diagrams.net/js/viewer-static.min.js'

function loadViewer(): Promise<void> {
  const w = window as any
  if (w.GraphViewer) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = VIEWER
    s.onload = () => resolve()
    s.onerror = () => reject()
    document.head.appendChild(s)
  })
}

onMounted(async () => {
  try {
    const xml = await (await fetch(withBase(props.src))).text()
    const div = document.createElement('div')
    div.className = 'mxgraph'
    div.setAttribute('data-mxgraph', JSON.stringify({
      xml, toolbar: 'zoom lightbox', nav: true, resize: true, 'auto-fit': true, lightbox: true, highlight: '#EAB308'
    }))
    box.value?.appendChild(div)
    await loadViewer()
    ;(window as any).GraphViewer.processElements()
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <div class="drawio-box">
    <div ref="box" />
    <p v-if="failed" class="drawio-fallback">
      Diagram tidak bisa dimuat. <a :href="withBase(src)" download>Unduh file .drawio</a>
    </p>
  </div>
</template>

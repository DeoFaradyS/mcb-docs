<script setup lang="ts">
// Pill status fitur: ada | berubah | baru | belum
const props = defineProps<{ type: 'ada' | 'berubah' | 'baru' | 'belum'; text?: string }>()
const label: Record<string, string> = {
  ada: 'Sudah ada',
  berubah: 'Berubah',
  baru: 'Baru',
  belum: 'Belum didesain'
}
</script>

<template>
  <span class="status" :class="`status--${props.type}`">
    <span class="status__dot" />{{ props.text ?? label[props.type] }}
  </span>
</template>

<script setup lang="ts">
defineProps<{ date: string }>()
</script>

<template>
  <section class="upd">
    <div class="upd__date">{{ date }}</div>
    <div class="upd__items"><slot /></div>
  </section>
</template>

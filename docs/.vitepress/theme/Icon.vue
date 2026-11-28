<script setup lang="ts">
// Ikon Lucide untuk dipakai di file .md: <Icon name="users" />
// Tambahkan ikon baru ke daftar `icons` di bawah kalau perlu.
import { computed } from 'vue'
import {
  Users, Puzzle, BookOpen, LockKeyhole, Check, Minus, LogIn, ShieldCheck,
  Workflow, Package, ShoppingCart, PlayCircle, Ticket, Newspaper, Receipt, User
} from 'lucide-vue-next'

const icons: Record<string, any> = {
  users: Users,
  puzzle: Puzzle,
  book: BookOpen,
  lock: LockKeyhole,
  check: Check,
  minus: Minus,
  login: LogIn,
  shield: ShieldCheck,
  flow: Workflow,
  package: Package,
  cart: ShoppingCart,
  play: PlayCircle,
  ticket: Ticket,
  news: Newspaper,
  receipt: Receipt,
  user: User
}

const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 18 })
const comp = computed(() => icons[props.name])
</script>

<template>
  <component :is="comp" v-if="comp" :size="props.size" :stroke-width="2" class="icon" aria-hidden="true" />
</template>

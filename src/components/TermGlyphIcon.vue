<template>
  <svg
    class="term-glyph"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { termGlyphs } from '@/data/termGlyphs'

const props = defineProps<{ termId: string }>()
const path = computed(() => termGlyphs[props.termId] ?? 'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0')
</script>

<style scoped>
.term-glyph {
  width: 16px;
  height: 16px;
  opacity: 0.85;
}
</style>

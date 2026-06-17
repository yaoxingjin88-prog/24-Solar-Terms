<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext'

const { ripples } = useAppContext()
</script>

<template>
  <Teleport to="body">
    <template v-for="r in ripples" :key="r.id">
      <!-- 外环：快速扩散的水墨晕 -->
      <div
        class="absolute w-40 h-40 rounded-full ink-ripple pointer-events-none z-10"
        :style="{ left: `${r.left}px`, top: `${r.top}px`, background: r.color }"
        aria-hidden="true"
      />
      <!-- 内核环：慢一拍的描边墨圈，增强落点的笔触感 -->
      <div
        class="absolute w-40 h-40 rounded-full ink-ripple-core pointer-events-none z-10"
        :style="{ left: `${r.left}px`, top: `${r.top}px`, borderColor: r.color }"
        aria-hidden="true"
      />
    </template>
  </Teleport>
</template>

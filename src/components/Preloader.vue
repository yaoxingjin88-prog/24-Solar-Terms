<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext'

const { showPreloader } = useAppContext()
</script>

<template>
  <Transition name="fade">
    <div
      v-if="showPreloader"
      class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-950 transition-opacity duration-1000"
    >
      <div class="relative w-64 h-64 flex items-center justify-center">
        <div class="absolute inset-0 rounded-full border-2 border-emerald-500/20 animate-ping opacity-30" />
        <div class="absolute w-24 h-24 bg-emerald-500 rounded-full blur-2xl opacity-10 animate-pulse" />
        <span class="text-5xl font-calligraphy tracking-[0.2em] text-white relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">万物生长</span>
      </div>
      <p class="mt-8 text-stone-400 font-serif tracking-[0.4em] text-xs animate-pulse">数字艺术特展 · 铺展天时画卷...</p>
    </div>
  </Transition>
</template>

<style scoped>
.fade-leave-active { transition: opacity 1s ease; }
.fade-leave-to { opacity: 0; }
</style>

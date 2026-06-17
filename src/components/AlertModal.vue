<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext'

const { alert, closeAlert } = useAppContext()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="alert.visible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      @click.self="closeAlert"
    >
      <div class="hologram-panel max-w-sm p-8 rounded-3xl border border-theme text-center space-y-4 shadow-2xl">
        <div class="text-4xl">{{ alert.emoji }}</div>
        <h4 class="font-bold text-lg font-serif text-theme-title tracking-widest">{{ alert.title }}</h4>
        <p class="text-xs text-theme-muted font-serif leading-relaxed whitespace-pre-line">{{ alert.message }}</p>
        <button class="alert-btn-confirm px-6 py-2 text-[10px] tracking-widest font-serif rounded-full hover:opacity-85 transition-colors" @click="closeAlert">
          敬悉天时
        </button>
      </div>
    </div>
  </Teleport>
</template>

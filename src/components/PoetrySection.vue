<script setup lang="ts">
import { poemCards } from '@/data'
import { speakPoetry } from '@/composables/useAudio'
import { useAppContext } from '@/composables/useAppContext'

const { showAlert } = useAppContext()
</script>

<template>
  <section class="relative py-24 z-10 bg-black/5 overflow-hidden border-t border-theme">
    <div class="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center">
      <span class="text-[18rem] font-calligraphy select-none text-theme-title leading-none">歲時流轉</span>
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <div class="mb-16">
        <span class="text-xs tracking-[0.2em] text-emerald-500 font-serif font-bold uppercase">Classic Poetry Scrolls</span>
        <h2 class="text-3xl md:text-4xl font-calligraphy text-theme-title tracking-widest mt-2">节气诗词画卷长廊</h2>
        <p class="text-theme-muted font-serif text-xs mt-1">一词唤春，一诗封冬。点击卡片内的吟诵，由浏览器 TTS 提供古意朗诵。</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div
          v-for="poem in poemCards"
          :key="poem.title"
          class="hologram-panel p-8 rounded-2xl border border-theme flex flex-col justify-between hover:-translate-y-2 ring-hover transition-all duration-300"
        >
          <div>
            <div class="flex justify-between items-start">
              <span class="text-3xl font-calligraphy" :class="poem.accentClass">{{ poem.title }}</span>
              <span class="text-[10px] font-serif text-theme-muted">{{ poem.author }}</span>
            </div>
            <div class="my-6 border-l-2 pl-4 space-y-2 text-theme-body font-serif leading-relaxed tracking-widest text-sm" :class="poem.borderClass.split(' ')[0]">
              <p v-for="(line, i) in poem.lines" :key="i">{{ line }}</p>
            </div>
          </div>
          <button
            class="w-full py-2.5 bg-theme-box text-theme-muted rounded-xl text-xs font-serif tracking-widest border border-theme transition-all flex items-center justify-center"
            :class="poem.borderClass.split(' ').slice(1).join(' ')"
            @click="speakPoetry(poem.text, showAlert)"
          >
            <i class="fas fa-play mr-2 text-[10px]" /> 经典吟诵
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

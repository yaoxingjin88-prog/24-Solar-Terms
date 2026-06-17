<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAppContext } from '@/composables/useAppContext'
import type { Season } from '@/types'

const { switchSeason, heroTag, heroAccent } = useAppContext()

const quickSeasons: { key: Season; label: string; hover: string }[] = [
  { key: 'spring', label: '春生', hover: 'hover:text-emerald-500' },
  { key: 'summer', label: '夏长', hover: 'hover:text-cyan-500' },
  { key: 'autumn', label: '秋收', hover: 'hover:text-amber-500' },
  { key: 'winter', label: '冬藏', hover: 'hover:text-blue-500' },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  gsap.to('#mountain-back', {
    y: -50,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
  })
  gsap.to('#mountain-front', {
    y: -20,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
  })
})
</script>

<template>
  <section id="hero" class="relative min-h-screen flex items-center justify-center z-10 overflow-hidden px-4 select-none">
    <div class="absolute inset-0 pointer-events-none opacity-20 mix-blend-screen">
      <svg viewBox="0 0 1440 600" class="absolute bottom-0 w-full h-full translate-y-12 scale-105" preserveAspectRatio="none">
        <path id="mountain-back" fill="#1b2838" d="M0,450 Q 360,250, 720,400 T 1440,300 L 1440,600 L 0,600 Z" />
      </svg>
      <svg viewBox="0 0 1440 600" class="absolute bottom-0 w-full h-full translate-y-6" preserveAspectRatio="none">
        <path id="mountain-front" fill="#111c24" d="M0,500 Q 300,350, 600,480 T 1440,380 L 1440,600 L 0,600 Z" />
      </svg>
    </div>

    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

    <div class="text-center relative z-20 space-y-8 max-w-5xl px-4 mt-16">
      <div
        class="inline-block px-4 py-1.5 bg-theme-box backdrop-blur-md text-[10px] tracking-[0.3em] rounded-full border border-theme animate-pulse"
        :class="heroAccent"
      >
        {{ heroTag }}
      </div>

      <h1 class="text-7xl md:text-9xl font-calligraphy tracking-[0.25em] text-theme-title drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] select-none">
        萬物生長
      </h1>

      <div class="flex items-center justify-center space-x-6 md:space-x-12 text-lg md:text-xl font-serif text-theme-body tracking-[0.45em] pt-4">
        <template v-for="(s, i) in quickSeasons" :key="s.key">
          <span v-if="i > 0" class="text-theme-muted">•</span>
          <span class="cursor-pointer transition-colors" :class="s.hover" @click="switchSeason(s.key)">{{ s.label }}</span>
        </template>
      </div>

      <div class="max-w-2xl mx-auto pt-10 border-t border-theme">
        <p class="text-xs md:text-sm text-theme-muted font-serif leading-relaxed tracking-[0.2em] opacity-80">
          夫天地者，万物之逆旅也；光阴者，百代之过客也。古人循天时而作，顺万物之律。
          在这里，拂去时间尘土，展开一幅交织着数字化中式美学、Procedural风物声景与无序物理粒子的宏大时间长卷。
        </p>
      </div>

      <div class="pt-12">
        <a href="#timeline-section" class="inline-flex flex-col items-center space-y-3 text-theme-muted hover:text-theme-title transition-colors">
          <span class="text-[9px] tracking-[0.4em] font-serif uppercase">向下滑动 探索物候时间海</span>
          <i class="fas fa-chevron-down animate-bounce text-sm" />
        </a>
      </div>
    </div>
  </section>
</template>

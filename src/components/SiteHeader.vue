<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext'
import { useAmbientAudio } from '@/composables/useAudio'
import type { Season } from '@/types'

const { toggleTheme, switchSeason, activeSeason, isLightMode, audioPlaying, particlesEnabled, toggleParticles, showAlert } = useAppContext()
const { toggleAudio } = useAmbientAudio(activeSeason, audioPlaying, showAlert)

const seasons: { key: Season; label: string }[] = [
  { key: 'spring', label: '春生' },
  { key: 'summer', label: '夏长' },
  { key: 'autumn', label: '秋收' },
  { key: 'winter', label: '冬藏' },
]

function navClass(season: Season) {
  return activeSeason.value === season ? 'season-btn-active' : 'text-theme-muted'
}

function onToggleAudio() {
  toggleAudio()
}
</script>

<template>
  <header class="fixed top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center bg-gradient-to-b from-black/20 to-transparent">
    <div class="flex items-center space-x-4">
      <span class="text-3xl font-calligraphy font-bold text-theme-title tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">廿四 · 萬物生</span>
      <span class="px-3 py-0.5 rounded border border-theme text-[10px] tracking-widest font-serif opacity-80 uppercase bg-theme-box text-theme-title">Digital Art Museum</span>
    </div>

    <nav class="hidden lg:flex space-x-2 bg-theme-chat backdrop-blur-md px-2 py-2 rounded-full border border-theme shadow-2xl">
      <button
        v-for="s in seasons"
        :key="s.key"
        class="px-8 py-2.5 rounded-full text-xs tracking-widest font-serif transition-all duration-500 hover:text-theme-title"
        :class="navClass(s.key)"
        @click="switchSeason(s.key)"
      >
        {{ s.label }}
      </button>
    </nav>

    <div class="flex items-center space-x-3">
      <button
        class="w-12 h-12 rounded-full bg-theme-box border border-theme flex items-center justify-center hover:scale-110 transition-all text-theme-title"
        aria-label="切换亮暗主题"
        @click="toggleTheme"
      >
        <i :class="['fas', isLightMode ? 'fa-moon' : 'fa-sun']" />
      </button>
      <button
        class="w-12 h-12 rounded-full bg-theme-box border border-theme flex items-center justify-center hover:scale-110 transition-all text-theme-title"
        :aria-label="particlesEnabled ? '关闭四时粒子' : '开启四时粒子'"
        :title="particlesEnabled ? '关闭四时粒子' : '开启四时粒子'"
        @click="toggleParticles"
      >
        <i :class="['fas', particlesEnabled ? 'fa-snowflake text-emerald-400' : 'fa-ban opacity-60']" />
      </button>
      <button
        class="w-12 h-12 rounded-full bg-theme-box border border-theme flex items-center justify-center hover:scale-110 transition-all text-theme-title"
        aria-label="切换环境音"
        @click="onToggleAudio"
      >
        <i :class="['fas', audioPlaying ? 'fa-volume-up text-emerald-400 animate-pulse' : 'fa-volume-mute']" />
      </button>
      <a href="#dashboard" class="hidden sm:inline-block text-xs uppercase tracking-[0.25em] font-serif font-bold text-theme-title hover:opacity-85 transition-colors">
        <i class="fas fa-chart-line mr-2" /> 物候数据
      </a>
    </div>
  </header>
</template>

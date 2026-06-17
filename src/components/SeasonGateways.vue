<script setup lang="ts">
import { useAppContext } from '@/composables/useAppContext'
import type { Season } from '@/types'

const { switchSeason } = useAppContext()

const cards: {
  season: Season
  en: string
  title: string
  emoji: string
  desc: string
  accent: string
  gradient: string
  tagClass: string
}[] = [
  { season: 'spring', en: 'SPRING · VERDANT', title: '春生之境', emoji: '🌱', desc: '律回岁晚冰霜少，春到人间草木知。大地解冻，新芽蕴积庞大生命张力。', accent: 'text-emerald-500', gradient: 'from-emerald-950/40', tagClass: 'text-emerald-500 bg-emerald-500/5' },
  { season: 'summer', en: 'SUMMER · BIOLUMINESCENT', title: '夏长之境', emoji: '☀️', desc: '绿筠尚含粉，蓬蓬竹下凉。繁星夜空，萤火纷飞，热量与生机达到巅峰状态。', accent: 'text-cyan-500', gradient: 'from-cyan-950/40', tagClass: 'text-cyan-500 bg-cyan-500/5' },
  { season: 'autumn', en: 'AUTUMN · GLOWING HARVEST', title: '秋收之境', emoji: '🍂', desc: '风吹麦浪，金色琥珀。一叶落而知秋，草木将一年的精粹凝结于饱满果实中。', accent: 'text-amber-500', gradient: 'from-amber-950/40', tagClass: 'text-amber-500 bg-amber-500/5' },
  { season: 'winter', en: 'WINTER · CRYOGENIC', title: '冬藏之境', emoji: '❄️', desc: '雪落红墙，天地闭藏。生机并未消亡，而是在重重冰封之下进行深沉凝练。', accent: 'text-theme-muted', gradient: 'from-blue-950/40', tagClass: 'text-theme-muted bg-theme-box' },
]
</script>

<template>
  <section id="gateways" class="relative py-24 z-10 px-4 md:px-12 bg-theme-box/20">
    <div class="max-w-7xl mx-auto text-center mb-16">
      <span class="text-xs tracking-[0.25em] text-emerald-400 font-serif uppercase">The 4 Realms</span>
      <h2 class="text-4xl font-calligraphy text-theme-title tracking-widest mt-2">四序变幻之境</h2>
      <p class="text-theme-muted text-xs font-serif mt-2">当您跨越任一境域，全站之声、色、画、粒子系统将随之剧变。</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto h-[550px]">
      <div
        v-for="card in cards"
        :key="card.season"
        class="group relative rounded-3xl overflow-hidden hologram-panel border border-theme cursor-pointer flex flex-col justify-between p-8 ring-hover transition-all duration-700"
        @click="switchSeason(card.season)"
      >
        <div class="absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" :class="card.gradient" />
        <div class="relative z-10 flex justify-between items-start">
          <div>
            <p class="font-serif text-[10px] tracking-widest" :class="card.accent">{{ card.en }}</p>
            <h3 class="text-3xl font-calligraphy text-theme-title tracking-widest mt-2">{{ card.title }}</h3>
          </div>
          <span class="text-2xl">{{ card.emoji }}</span>
        </div>
        <div class="relative z-10 space-y-4">
          <p class="text-theme-muted text-xs font-serif leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">{{ card.desc }}</p>
          <span class="inline-block text-xs font-serif border border-theme px-3 py-1 rounded-full" :class="card.tagClass">
            进入{{ card.title.slice(0, 2) }}境
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

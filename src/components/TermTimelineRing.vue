<script setup lang="ts">
import { computed } from 'vue'
import { solarTermsList, solarTermsData } from '@/data'
import type { Season, TermKey } from '@/types'

const props = defineProps<{ activeId: TermKey }>()
defineEmits<{ select: [id: TermKey] }>()

const terms = solarTermsList
const activeTerm = computed(() => solarTermsData[props.activeId])

const R = 88
const step = (2 * Math.PI) / 24
const startOffset = -Math.PI / 2

const seasonColors: Record<Season, string> = {
  spring: '#5f9d72',
  summer: '#3fb2c1',
  autumn: '#f0a93a',
  winter: '#8aa0b8',
}

function angle(i: number) { return startOffset + i * step }
function dotPos(i: number) { const a = angle(i); return { x: R * Math.cos(a), y: R * Math.sin(a) } }
function labelPos(i: number) { const a = angle(i); const r = R + 16; return { x: r * Math.cos(a), y: r * Math.sin(a) } }

function arcPath(startIdx: number, count: number, r: number) {
  const a1 = angle(startIdx) - step * 0.5
  const a2 = angle(startIdx + count - 1) + step * 0.5
  const x1 = r * Math.cos(a1); const y1 = r * Math.sin(a1)
  const x2 = r * Math.cos(a2); const y2 = r * Math.sin(a2)
  const large = count > 12 ? 1 : 0
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
}

const seasonSegments = computed(() => {
  const segs = [
    { season: 'spring' as Season, startIdx: 0, count: 6 },
    { season: 'summer' as Season, startIdx: 6, count: 6 },
    { season: 'autumn' as Season, startIdx: 12, count: 6 },
    { season: 'winter' as Season, startIdx: 18, count: 6 },
  ]
  return segs.map(s => ({ ...s, d: arcPath(s.startIdx, s.count, R), color: seasonColors[s.season] }))
})

const activeDot = computed(() => {
  const i = terms.findIndex(t => t.id === props.activeId)
  return i >= 0 ? dotPos(i) : null
})

const keyTerms = ['lichun', 'chunfen', 'lixia', 'xiazhi', 'liqiu', 'qiufen', 'lidong', 'dongzhi']
function isKeyTerm(id?: TermKey) { return id ? keyTerms.includes(id) : false }
</script>

<template>
  <div class="term-ring">
    <svg class="ring-svg" viewBox="-110 -110 220 220" role="img">
      <title>二十四节气位置</title>
      <circle cx="0" cy="0" r="88" fill="none" stroke="var(--panel-border)" stroke-width="1" />

      <path v-for="seg in seasonSegments" :key="seg.season"
        :d="seg.d" fill="none" :stroke="seg.color" stroke-width="10" opacity="0.18" stroke-linecap="butt" />

      <g v-for="(term, i) in terms" :key="term.id">
        <circle
          :cx="dotPos(i).x" :cy="dotPos(i).y" r="5"
          :fill="term.id === activeId ? 'var(--active-color)' : 'var(--box-bg)'"
          :stroke="term.id === activeId ? 'var(--active-color)' : 'var(--panel-border)'"
          stroke-width="1.5"
          class="ring-dot"
          style="cursor:pointer"
          @click="$emit('select', term.id as TermKey)"
        />
        <text v-if="isKeyTerm(term.id)"
          :x="labelPos(i).x" :y="labelPos(i).y"
          text-anchor="middle" dominant-baseline="middle"
          class="ring-label" :class="{ active: term.id === activeId }">
          {{ term.title }}
        </text>
      </g>

      <circle v-if="activeDot"
        :cx="activeDot.x" :cy="activeDot.y" r="5"
        fill="none" stroke="var(--active-color)" stroke-width="2" class="ring-pulse" />

      <text x="0" y="-6" text-anchor="middle" class="ring-center-name">{{ activeTerm?.title ?? '' }}</text>
      <text x="0" y="12" text-anchor="middle" class="ring-center-sub">第 {{ activeTerm?.order }} 节气</text>
    </svg>
  </div>
</template>

<style scoped>
.term-ring { width: 100%; display: flex; justify-content: center; }
.ring-svg { width: min(240px, 100%); height: min(240px, 100%); overflow: visible; }
.ring-dot { transition: fill 0.3s ease; }
.ring-dot:hover { fill: var(--active-color); }
.ring-pulse { animation: ringPulse 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes ringPulse {
  0%, 100% { r: 6; opacity: 0.8; }
  50% { r: 11; opacity: 0; }
}
.ring-label { font-family: 'Ma Shan Zheng', cursive; font-size: 9px; fill: var(--text-muted); pointer-events: none; }
.ring-label.active { fill: var(--active-color); font-size: 10px; }
.ring-center-name {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 22px;
  fill: var(--text-title);
}
.ring-center-sub { font-size: 9px; fill: var(--text-muted); letter-spacing: 0.08em; }
</style>

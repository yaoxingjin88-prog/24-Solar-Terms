<template>
  <div class="mountain-layer" aria-hidden="true">
    <svg
      v-for="(lyr, li) in layers"
      :key="li"
      class="mt-svg"
      :class="`layer-${li}`"
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMax slice"
      :style="{
        transform: `translateX(${offsets[li].toFixed(1)}px)`,
        opacity: lyr.opacity,
      }"
    >
      <defs>
        <linearGradient :id="`mg${li}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   :stop-color="lyr.color" stop-opacity="0.0" />
          <stop offset="25%"  :stop-color="lyr.color" stop-opacity="0.4" />
          <stop offset="60%"  :stop-color="lyr.color" stop-opacity="0.85" />
          <stop offset="100%" :stop-color="lyr.color" stop-opacity="1.0" />
        </linearGradient>
      </defs>
      <path :d="lyr.path" :fill="`url(#mg${li})`" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { Season } from '@/types'

const props = defineProps<{ season: Season }>()

const mx = ref(0)
// 4 layers: [far-mist, far, mid, near] — near has strongest parallax
const offsets = computed(() => [
  mx.value * 0.002,
  mx.value * 0.007,
  mx.value * 0.016,
  mx.value * 0.032,
])

function onMouseMove(e: MouseEvent) {
  mx.value = e.clientX - window.innerWidth / 2
}

function buildPath(pts: number[][]): string {
  let d = `M -40 490 L ${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1]
    const [cx, cy] = pts[i]
    const midX = (px + cx) / 2
    d += ` C ${midX} ${py}, ${midX} ${cy}, ${cx} ${cy}`
  }
  d += ` L 1480 490 Z`
  return d
}

// Season palette: [far-mist, far, mid, near]
const palettes: Record<Season, [string, string, string, string]> = {
  spring: ['#c8d8c8', '#7eaa82', '#5a8260', '#3d6244'],
  summer: ['#a8c4b0', '#3d7a4a', '#285c34', '#1a4224'],
  autumn: ['#d4b888', '#9e7a34', '#7a5818', '#563c0a'],
  winter: ['#b8ccd8', '#6a8eaa', '#4a6e8e', '#2e5070'],
}

// 4-layer peak sets per season (viewBox 0 0 1440 480, y=480 is bottom)
const peakSets: Record<Season, number[][][]> = {
  spring: [
    // far-mist
    [[0,450],[240,428],[480,440],[720,425],[960,438],[1200,428],[1440,445]],
    // far
    [[0,460],[180,400],[360,420],[540,384],[720,408],[900,390],[1080,412],[1260,395],[1440,425]],
    // mid
    [[0,468],[150,365],[300,395],[450,318],[600,360],[750,298],[900,342],[1050,278],[1200,325],[1350,295],[1440,375]],
    // near — dramatic lyrical peaks
    [[0,478],[112,298],[224,145],[336,368],[448,108],[560,285],[672,475],[784,228],[896,148],[1008,375],[1120,478],[1232,255],[1344,165],[1440,355]],
  ],
  summer: [
    [[0,448],[240,425],[480,438],[720,422],[960,435],[1200,424],[1440,443]],
    [[0,458],[175,392],[350,414],[525,375],[700,400],[875,382],[1050,406],[1225,388],[1440,420]],
    [[0,465],[145,352],[290,384],[435,305],[580,348],[725,284],[870,332],[1015,265],[1160,314],[1305,278],[1440,364]],
    [[0,475],[108,285],[216,128],[324,358],[432,92],[540,272],[648,472],[756,215],[864,132],[972,362],[1080,476],[1188,242],[1296,152],[1404,342],[1440,382]],
  ],
  autumn: [
    [[0,452],[240,430],[480,442],[720,428],[960,440],[1200,430],[1440,447]],
    [[0,462],[182,404],[364,422],[546,386],[728,410],[910,392],[1092,414],[1274,398],[1440,428]],
    [[0,470],[155,368],[310,398],[465,322],[620,364],[775,302],[930,346],[1085,282],[1240,330],[1395,298],[1440,370]],
    [[0,478],[115,305],[230,155],[345,372],[460,118],[575,292],[690,474],[805,238],[920,158],[1035,368],[1150,478],[1265,262],[1380,170],[1440,352]],
  ],
  winter: [
    [[0,449],[240,426],[480,439],[720,423],[960,436],[1200,425],[1440,444]],
    [[0,459],[170,396],[340,416],[510,378],[680,402],[850,384],[1020,408],[1190,390],[1360,412],[1440,422]],
    [[0,466],[148,358],[296,390],[444,312],[592,354],[740,290],[888,336],[1036,272],[1184,318],[1332,285],[1440,360]],
    [[0,476],[106,292],[212,136],[318,362],[424,98],[530,278],[636,470],[742,222],[848,140],[954,358],[1060,476],[1166,248],[1272,158],[1378,338],[1440,375]],
  ],
}

const layers = computed(() => {
  const palette = palettes[props.season]
  const peaks   = peakSets[props.season]
  return [0, 1, 2, 3].map(li => ({
    path:    buildPath(peaks[li]),
    color:   palette[li],
    opacity: [0.42, 0.62, 0.80, 0.96][li],
  }))
})

onMounted(() => window.addEventListener('mousemove', onMouseMove, { passive: true }))
onUnmounted(() => window.removeEventListener('mousemove', onMouseMove))
</script>

<style scoped>
.mountain-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.mt-svg {
  position: absolute;
  bottom: 0;
  left: -5%;
  width: 110%;
  height: 62vh;
  min-height: 280px;
  max-height: 620px;
  will-change: transform;
  transition: opacity 1.6s ease;
}

/* Depth blur — far layers are softer */
.layer-0 { filter: blur(3px); }
.layer-1 { filter: blur(1.5px); }
.layer-2 { filter: blur(0.5px); }
.layer-3 { filter: none; }
</style>

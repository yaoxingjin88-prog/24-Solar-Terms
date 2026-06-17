<script setup lang="ts">
import { ref } from 'vue'
import { useAppContext } from '@/composables/useAppContext'

const { showAlert } = useAppContext()
const sunCx = ref(50)
const sunCy = ref(50)

function setSunElevation(mode: 'winter' | 'equinox' | 'summer') {
  if (mode === 'winter') {
    sunCx.value = 15
    sunCy.value = 70
    showAlert('黄道位置 · 冬至', '太阳几乎直射南回归线。北半球正午太阳高度达到全年最低，黑夜长如永夜。', '❄️')
  } else if (mode === 'equinox') {
    sunCx.value = 50
    sunCy.value = 50
    showAlert('黄道位置 · 春秋分', '太阳直射点完美回归赤道面。全球各地朝暮平分，自然阴阳圆润均等。', '🌗')
  } else {
    sunCx.value = 85
    sunCy.value = 20
    showAlert('黄道位置 · 夏至', '太阳直射北回归线。北半球正午地平经天最高，白昼时间达到历史峰值。', '☀️')
  }
}
</script>

<template>
  <section id="dashboard" class="relative py-24 z-10 px-4 md:px-12 bg-black/10 border-t border-theme">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-xs tracking-[0.25em] text-cyan-400 font-serif font-bold uppercase">Data Storytelling</span>
        <h2 class="text-3xl md:text-4xl font-calligraphy text-theme-title tracking-wider mt-2">万物运行 · 自然科学度量衡</h2>
        <p class="text-theme-muted font-serif text-xs max-w-xl mx-auto mt-2">
          用现代天文物理学与大数据可视化，解构东方先贤宏大的二十四节气天体轨迹
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="p-8 rounded-3xl hologram-panel flex flex-col justify-between min-h-[380px] ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center mb-4">
              <span class="text-[9px] font-serif tracking-widest text-theme-muted uppercase">Thermal Cycles</span>
              <span class="text-amber-500 animate-pulse"><i class="fas fa-temperature-high" /></span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body">四季地表温差波动谱线</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">冬至地表气温降至冰点，经春回暖，在夏至与大暑达到全年峰值。</p>
          </div>
          <div class="my-6 relative h-32">
            <svg class="w-full h-full" viewBox="0 0 300 120">
              <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3" />
              <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3" />
              <path d="M0 100 Q 75 115, 150 15 T 300 100 L 300 120 L 0 120 Z" fill="url(#tempGrad)" opacity="0.1" />
              <path d="M0 100 Q 75 115, 150 15 T 300 100" fill="none" stroke="var(--active-color)" stroke-width="3" stroke-linecap="round" class="transition-all duration-1000" />
              <circle cx="150" cy="15" r="4" fill="var(--active-color)" class="transition-all duration-1000" />
              <text x="145" y="8" font-size="7" fill="var(--active-color)" font-weight="bold">大暑 38.5°C</text>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#ff9f43" />
                  <stop offset="100%" stop-color="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p class="text-[10px] text-theme-muted font-serif text-center">* 曲线正随全站激活季节参数自适应拟合</p>
        </div>

        <div class="p-8 rounded-3xl hologram-panel flex flex-col justify-between min-h-[380px] ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center mb-4">
              <span class="text-[9px] font-serif tracking-widest text-theme-muted uppercase">Precipitation Index</span>
              <span class="text-cyan-500 animate-pulse"><i class="fas fa-water" /></span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body">节气时令降水量科学谱</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">雨水与清明标志春季降雨递增，大暑时节雨量暴涨进入全盛充沛期。</p>
          </div>
          <div class="my-6 grid grid-cols-4 gap-4 items-end h-32 px-4">
            <div class="flex flex-col items-center">
              <div class="w-8 bg-white/5 rounded-t-lg h-10 relative overflow-hidden"><div class="absolute bottom-0 w-full bg-emerald-500/40 h-[30%]" /></div>
              <span class="text-[9px] font-serif text-theme-muted mt-2">雨水</span>
            </div>
            <div class="flex flex-col items-center">
              <div class="w-8 bg-white/5 rounded-t-lg h-20 relative overflow-hidden"><div class="absolute bottom-0 w-full bg-emerald-500/70 h-[65%]" /></div>
              <span class="text-[9px] font-serif text-theme-muted mt-2">谷雨</span>
            </div>
            <div class="flex flex-col items-center">
              <div class="w-8 bg-white/5 rounded-t-lg h-28 relative overflow-hidden"><div class="absolute bottom-0 w-full bg-cyan-500/80 h-[90%]" /></div>
              <span class="text-[9px] font-serif text-theme-muted mt-2">大暑</span>
            </div>
            <div class="flex flex-col items-center">
              <div class="w-8 bg-white/5 rounded-t-lg h-12 relative overflow-hidden"><div class="absolute bottom-0 w-full bg-blue-500/40 h-[15%]" /></div>
              <span class="text-[9px] font-serif text-theme-muted mt-2">冬至</span>
            </div>
          </div>
          <p class="text-[10px] text-theme-muted font-serif text-center">自适应天时，条形图表高度会柔顺缩放</p>
        </div>

        <div class="p-8 rounded-3xl hologram-panel flex flex-col justify-between min-h-[380px] ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center mb-4">
              <span class="text-[9px] font-serif tracking-widest text-theme-muted uppercase">Celestial Mechanics</span>
              <span class="text-yellow-500 animate-pulse"><i class="fas fa-sun" /></span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body">昼夜更替与太阳高度黄道轨</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">太阳直射高度决定白昼长短。点击对应时令，实时演算恒星轨道倾斜角。</p>
          </div>
          <div class="my-4 flex justify-center items-center h-28 relative">
            <svg class="w-40 h-40 overflow-visible" viewBox="0 0 100 100">
              <path d="M 10 90 A 40 40 0 0 1 90 90" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" stroke-dasharray="4,4" />
              <circle :cx="sunCx" :cy="sunCy" r="6" fill="#f39c12" class="filter drop-shadow-[0_0_12px_rgba(243,156,18,0.9)] transition-all duration-700" />
              <rect x="35" y="86" width="30" height="4" fill="#34495e" rx="1.5" />
              <text x="36" y="81" font-size="5" fill="#7f8c8d" font-weight="bold">地心观测点</text>
            </svg>
          </div>
          <div class="flex justify-around bg-white/5 p-1 rounded-xl border border-theme">
            <button class="text-[10px] font-serif py-1.5 px-3 rounded text-theme-body hover:bg-white/10 transition-colors" @click="setSunElevation('winter')">冬至 (极夜)</button>
            <button class="text-[10px] font-serif py-1.5 px-3 rounded text-theme-body hover:bg-white/10 transition-colors" @click="setSunElevation('equinox')">春秋分 (对分)</button>
            <button class="text-[10px] font-serif py-1.5 px-3 rounded text-theme-body hover:bg-white/10 transition-colors" @click="setSunElevation('summer')">夏至 (极昼)</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

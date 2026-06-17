<script setup lang="ts">
import { ref } from 'vue'
import { useAppContext } from '@/composables/useAppContext'

const { triggerRainEgg, triggerJingzheEgg, showAlert } = useAppContext()
const wheatValue = ref(30)
const dumplings = ref([true, true, true])

function updateWheatGrowth(val: number) {
  wheatValue.value = val
}

function eatDumpling(index: number) {
  dumplings.value[index] = false
  const quotes = ['水饺成金元宝，财运滚滚！', '冬至大如年，福报无疆！', '喝完热汤，温暖寒冬！']
  showAlert('冬至祛寒', quotes[Math.floor(Math.random() * quotes.length)], '🥟')
}
</script>

<template>
  <section class="py-24 z-10 relative bg-black/5 border-t border-theme">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-16">
        <span class="text-xs tracking-[0.2em] text-emerald-500 font-serif font-bold uppercase">Mythology & Rituals</span>
        <h2 class="text-3xl md:text-4xl font-calligraphy text-theme-title tracking-wider mt-2">物候习俗秘境</h2>
        <p class="text-theme-muted font-serif text-xs mt-1">在数字化时空中探索古老华夏的天时仪式：</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="hologram-panel p-6 rounded-2xl flex flex-col justify-between h-72 border border-theme ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center">
              <span class="text-[10px] text-emerald-500 border border-theme bg-emerald-500/5 px-2.5 py-0.5 rounded-full font-serif">雨水 · 降雨</span>
              <span class="text-lg">☔</span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body mt-4">雨水 · 全屏呼风唤雨</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">天一生水，春始雨量渐增。点击可在全屏引发蔚蓝色流星雨粒子风暴。</p>
          </div>
          <button class="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-theme rounded-xl text-[10px] tracking-widest font-serif transition-colors" @click="triggerRainEgg">
            全屏呼风唤雨
          </button>
        </div>

        <div class="hologram-panel p-6 rounded-2xl flex flex-col justify-between h-72 border border-theme ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center">
              <span class="text-[10px] text-emerald-500 border border-theme bg-emerald-500/5 px-2.5 py-0.5 rounded-full font-serif">惊蛰 · 震雷</span>
              <span class="text-lg">🦋</span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body mt-4">惊蛰 · 春雷惊蛰苏醒</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">春雷始鸣，惊醒蛰伏土壤之百虫。点击可引发天雷震荡，昆虫如蝶纷飞。</p>
          </div>
          <button class="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-theme rounded-xl text-[10px] tracking-widest font-serif transition-colors" @click="triggerJingzheEgg">
            惊醒百虫（听春雷）
          </button>
        </div>

        <div class="hologram-panel p-6 rounded-2xl flex flex-col justify-between h-72 border border-theme ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center">
              <span class="text-[10px] text-amber-500 border border-theme bg-amber-500/5 px-2.5 py-0.5 rounded-full font-serif">小满 · 灌浆</span>
              <span class="text-lg">🌾</span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body mt-4">小满 · 麦穗灌浆微操</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">物至此小得盈满。拖动下方划块为谷物麦穗源源灌注黄金饱满度。</p>
          </div>
          <div class="space-y-2">
            <input v-model.number="wheatValue" type="range" min="0" max="100" class="w-full h-1 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-500" @input="updateWheatGrowth(wheatValue)">
            <div class="flex justify-between text-[9px] text-theme-muted font-serif">
              <span>颗粒无收</span>
              <span class="text-amber-500">{{ wheatValue >= 90 ? '颗粒饱满 · 大丰收！🌾' : `饱满度 ${wheatValue}%` }}</span>
            </div>
          </div>
        </div>

        <div class="hologram-panel p-6 rounded-2xl flex flex-col justify-between h-72 border border-theme ring-hover transition-all">
          <div>
            <div class="flex justify-between items-center">
              <span class="text-[10px] text-theme-title border border-theme bg-theme-box px-2.5 py-0.5 rounded-full font-serif">冬至 · 习俗</span>
              <span class="text-lg">🥟</span>
            </div>
            <h4 class="text-lg font-bold font-serif text-theme-body mt-4">冬至 · 饺子祛寒习俗</h4>
            <p class="text-xs text-theme-muted mt-2 font-serif leading-relaxed">冬至吃饺子，保暖防冻耳朵。点击吃掉下方的饺子触发冬至习俗常识！</p>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex space-x-2">
              <span
                v-for="(visible, i) in dumplings"
                :key="i"
                class="cursor-pointer hover:scale-125 transition-transform text-2xl filter drop-shadow"
                :class="{ 'opacity-0 pointer-events-none': !visible }"
                @click="eatDumpling(i)"
              >🥟</span>
            </div>
            <span class="text-[9px] font-serif text-theme-muted">点饺子御寒 🥟</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

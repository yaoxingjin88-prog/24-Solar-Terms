<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getCurrentTermKey } from '@/data'
import { useAppContext } from '@/composables/useAppContext'
import SolarWheel from '@/components/SolarWheel.vue'
import type { TermKey } from '@/types'

const { openTermDetail } = useAppContext()

const activeWheelId = ref<TermKey>(getCurrentTermKey())

function onSelect(id: TermKey) {
  activeWheelId.value = id
  // 点击轮盘节气：打开全屏沉浸详情弹层（内部已联动季节光影与沙盒背景）
  openTermDetail(id)
}

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  gsap.from('#timeline-section .wheel-reveal', {
    opacity: 0,
    y: 40,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#timeline-section', start: 'top 80%' },
  })
})
</script>

<template>
  <section id="timeline-section" class="relative py-24 z-10 px-4 md:px-12 bg-black/10">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 space-y-4 md:space-y-0">
        <div>
          <h2 class="text-4xl font-calligraphy text-theme-title tracking-wider">天时 · 节气年轮</h2>
          <p class="text-theme-muted font-serif mt-2 text-xs">拖动轮盘 / 悬停预览 / 点击任一节气，唤醒其专属「数字光影沙盒」并联动全站季节光影</p>
        </div>
        <div class="flex space-x-2">
          <span class="px-3 py-1 rounded-full border border-theme bg-emerald-500/5 text-emerald-500 text-[10px] font-serif">二十四节气</span>
          <span class="px-3 py-1 rounded-full border border-theme bg-amber-500/5 text-amber-500 text-[10px] font-serif">岁序流转</span>
        </div>
      </div>

      <div class="wheel-reveal flex justify-center">
        <SolarWheel :active-id="activeWheelId" @select="onSelect" />
      </div>
    </div>
  </section>
</template>

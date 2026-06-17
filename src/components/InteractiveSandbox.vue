<script setup lang="ts">
import { ref } from 'vue'
import { SANDBOX_TABS } from '@/data'
import { useSandboxCanvas } from '@/composables/useSandboxCanvas'
import { useAppContext } from '@/composables/useAppContext'
import type { SandboxMode } from '@/types'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const viewportRef = ref<HTMLElement | null>(null)
const { isLightMode, activeSandboxMode, sandboxData, toggleSandbox } = useAppContext()

useSandboxCanvas(canvasRef, viewportRef, isLightMode, activeSandboxMode)

function tabClass(mode: SandboxMode) {
  return activeSandboxMode.value === mode
    ? 'px-6 py-3 rounded-full border border-theme bg-theme-box text-theme-title font-serif text-xs tracking-widest transition-all shadow-md'
    : 'px-6 py-3 rounded-full border border-theme text-theme-muted font-serif text-xs tracking-widest transition-all hover:bg-theme-box'
}
</script>

<template>
  <section id="interactive-sandbox" class="relative py-24 z-10 px-4 md:px-12 bg-stone-950/10 text-theme-body overflow-hidden">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

    <div class="max-w-7xl mx-auto relative z-10">
      <div class="text-center mb-12">
        <span class="text-xs uppercase tracking-[0.25em] text-emerald-400 font-serif font-semibold">Procedural Interaction Arena</span>
        <h2 class="text-4xl font-calligraphy text-theme-title mt-2 tracking-widest">数字物候光影沙盒</h2>
        <p class="text-theme-muted font-serif text-xs max-w-xl mx-auto mt-2">
          点击时令，即可唤醒完全用复杂 HTML5 数学物理引擎驱动的自生成风物特效
        </p>

        <div class="flex flex-wrap justify-center gap-3 mt-8">
          <button
            v-for="tab in SANDBOX_TABS"
            :key="tab.mode"
            :class="tabClass(tab.mode)"
            @click="toggleSandbox(tab.mode)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div ref="viewportRef" class="relative w-full h-[600px] rounded-3xl overflow-hidden neon-border flex flex-col justify-between p-8 md:p-12">
        <div class="absolute inset-0 neon-border-inner z-0 rounded-3xl" />
        <canvas ref="canvasRef" class="absolute inset-0 z-10 pointer-events-auto cursor-crosshair" />

        <div class="flex justify-between items-start w-full relative z-20 pointer-events-none select-none">
          <div>
            <span class="px-3 py-1 bg-theme-box border border-theme rounded text-[10px] tracking-widest text-emerald-500 uppercase">{{ sandboxData.tag }}</span>
            <h3 class="text-4xl md:text-5xl font-calligraphy text-theme-title mt-4 tracking-widest">{{ sandboxData.title }}</h3>
            <p class="text-theme-muted text-xs font-serif mt-2 max-w-md leading-relaxed">{{ sandboxData.desc }}</p>
          </div>
          <div class="text-right">
            <p class="text-2xl md:text-3xl font-playfair italic text-theme-title opacity-40">{{ sandboxData.en }}</p>
            <p class="text-[10px] text-theme-muted font-serif mt-1">{{ sandboxData.date }}</p>
          </div>
        </div>

        <div class="relative z-20 w-full md:w-auto self-end pointer-events-auto">
          <div class="bg-theme-chat backdrop-blur-md border border-theme p-5 rounded-2xl flex items-center space-x-4 max-w-md shadow-2xl">
            <div class="w-12 h-12 rounded-full bg-emerald-500/10 border border-theme flex items-center justify-center text-emerald-500">
              <i class="fas fa-feather-alt" />
            </div>
            <div>
              <p class="text-[10px] text-theme-muted tracking-wider font-serif">诗篇共鸣</p>
              <p class="text-xs text-theme-body mt-0.5 leading-relaxed font-serif">"{{ sandboxData.poem }}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

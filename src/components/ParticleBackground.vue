<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useThreeParticles } from '@/composables/useThreeParticles'
import { useAppContext } from '@/composables/useAppContext'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { isLightMode, activeSeason, particlesEnabled, registerRainEggHandler } = useAppContext()
const { pulseRainEffect } = useThreeParticles(canvasRef, isLightMode, activeSeason, particlesEnabled)

onMounted(() => {
  registerRainEggHandler(pulseRainEffect)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
    :class="particlesEnabled ? 'opacity-100' : 'opacity-0'"
    aria-hidden="true"
  />
</template>

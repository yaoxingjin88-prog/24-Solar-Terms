<script setup lang="ts">
import { provideAppContext } from '@/composables/useAppContext'
import Preloader from '@/components/Preloader.vue'
import ParticleBackground from '@/components/ParticleBackground.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import AlertModal from '@/components/AlertModal.vue'
import InkRipples from '@/components/InkRipples.vue'
import HeroSection from '@/components/HeroSection.vue'
import SeasonGateways from '@/components/SeasonGateways.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import InteractiveSandbox from '@/components/InteractiveSandbox.vue'
import EasterEggsSection from '@/components/EasterEggsSection.vue'
import DashboardSection from '@/components/DashboardSection.vue'
import PoetrySection from '@/components/PoetrySection.vue'
import AiChatPanel from '@/components/AiChatPanel.vue'
import TermDetailModal from '@/components/TermDetailModal.vue'

provideAppContext()
</script>

<template>
  <div class="relative min-h-screen">
    <Preloader />
    <ParticleBackground />
    <SiteHeader />
    <AlertModal />
    <InkRipples />
    <HeroSection />
    <SeasonGateways />
    <TimelineSection />
    <InteractiveSandbox />
    <EasterEggsSection />
    <DashboardSection />
    <PoetrySection />
    <AiChatPanel />
    <TermDetailModal />
  </div>
</template>

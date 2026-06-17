import { ref, watch, provide, inject, onUnmounted, type InjectionKey, type Ref } from 'vue'
import type { AlertState, InkRipple, SandboxMode, Season, SolarTermData, TermKey } from '@/types'
import { resolveSandboxMode, SEASON_HERO, solarTermsData } from '@/data'
import { playCue, vibrate } from '@/composables/useAudio'

export interface AppContext {
  isLightMode: Ref<boolean>
  activeSeason: Ref<Season>
  activeSandboxMode: Ref<SandboxMode>
  sandboxData: Ref<SolarTermData>
  heroTag: Ref<string>
  heroAccent: Ref<string>
  alert: Ref<AlertState>
  ripples: Ref<InkRipple[]>
  audioPlaying: Ref<boolean>
  showPreloader: Ref<boolean>
  detailTermId: Ref<TermKey | null>
  particlesEnabled: Ref<boolean>
  toggleParticles: () => void
  toggleTheme: () => void
  switchSeason: (season: Season) => void
  toggleSandbox: (mode: string) => void
  openImmersiveDetail: (termKey: TermKey) => void
  openTermDetail: (termKey: TermKey) => void
  closeTermDetail: () => void
  showAlert: (title: string, message: string, emoji?: string) => void
  closeAlert: () => void
  setAudioPlaying: (value: boolean) => void
  updateSeasonColors: () => void
  registerRainEggHandler: (fn: () => void) => void
  triggerRainEgg: () => void
  triggerJingzheEgg: () => void
}

const APP_KEY: InjectionKey<AppContext> = Symbol('app-context')

let rippleId = 0

export function provideAppContext() {
  const isLightMode = ref(false)
  const activeSeason = ref<Season>('spring')
  const activeSandboxMode = ref<SandboxMode>('qingming')
  const sandboxData = ref<SolarTermData>(solarTermsData.qingming)
  const heroTag = ref(SEASON_HERO.spring.tag)
  const heroAccent = ref(SEASON_HERO.spring.accent)
  const audioPlaying = ref(false)
  const showPreloader = ref(true)
  const detailTermId = ref<TermKey | null>(null)
  const particlesEnabled = ref(true)

  function toggleParticles() {
    particlesEnabled.value = !particlesEnabled.value
    showAlert(
      particlesEnabled.value ? '四时粒子 · 已开启' : '四时粒子 · 已停歇',
      particlesEnabled.value
        ? '春夏秋冬的飘洒粒子重新流动，天地光影再度流转。'
        : '已关闭背景粒子下落，画面归于澄澈宁静。',
      particlesEnabled.value ? '✨' : '🌙',
    )
  }
  const alert = ref<AlertState>({
    visible: false,
    title: '通知',
    message: '',
    emoji: '💡',
  })
  const ripples = ref<InkRipple[]>([])

  function showAlert(title: string, message: string, emoji = '💡') {
    alert.value = { visible: true, title, message, emoji }
  }

  function closeAlert() {
    alert.value = { ...alert.value, visible: false }
  }

  function updateHeroForSeason(season: Season) {
    const meta = SEASON_HERO[season]
    heroTag.value = meta.tag
    heroAccent.value = meta.accent
  }

  function updateSeasonColors() {
    const root = document.documentElement
    const season = activeSeason.value
    const light = isLightMode.value

    const palette = {
      spring: light
        ? { color: '#2e7d32', glow: 'var(--spring-glow)', bg: '#faf9f6' }
        : { color: '#85e3b3', glow: 'var(--spring-glow)', bg: '#040806' },
      summer: light
        ? { color: '#006064', glow: 'var(--summer-glow)', bg: '#edf5f7' }
        : { color: '#3fb2c1', glow: 'var(--summer-glow)', bg: '#03080c' },
      autumn: light
        ? { color: '#d84315', glow: 'var(--autumn-glow)', bg: '#fcfbf7' }
        : { color: '#f39c12', glow: 'var(--autumn-glow)', bg: '#090602' },
      winter: light
        ? { color: '#37474f', glow: 'var(--winter-glow)', bg: '#f0f2f5' }
        : { color: '#95a5a6', glow: 'var(--winter-glow)', bg: '#06070a' },
    }

    const p = palette[season]
    root.style.setProperty('--active-color', p.color)
    root.style.setProperty('--active-glow', p.glow)
    document.body.style.backgroundColor = p.bg
  }

  function applyThemeClass() {
    document.documentElement.classList.toggle('theme-light', isLightMode.value)
  }

  // 涟漪以中心点表示；InkRipples 用 w-40/h-40（半径 80）渲染，故偏移 80 居中
  function addRipple(centerX?: number, centerY?: number) {
    const cx = centerX ?? window.innerWidth / 2
    const cy = centerY ?? window.innerHeight / 2
    const id = ++rippleId
    ripples.value.push({
      id,
      left: cx - 80,
      top: cy - 80,
      color: isLightMode.value ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)',
    })
    window.setTimeout(() => {
      ripples.value = ripples.value.filter(r => r.id !== id)
    }, 2500)
  }

  // 全局点击：落点处生成水墨涟漪 + 轻点音效（节流避免连点堆积）
  let lastRippleAt = 0
  function onGlobalPointerDown(e: PointerEvent) {
    const now = e.timeStamp
    if (now - lastRippleAt < 120) return
    lastRippleAt = now
    addRipple(e.clientX, e.clientY)
    playCue('tap')
  }

  function toggleSandbox(mode: string) {
    const { sandbox, termKey } = resolveSandboxMode(mode)
    activeSandboxMode.value = sandbox
    sandboxData.value = solarTermsData[termKey]
  }

  function switchSeason(season: Season) {
    activeSeason.value = season
    updateSeasonColors()
    updateHeroForSeason(season)
    toggleSandbox(season)
    addRipple()
    playCue('season')
    vibrate([20, 30, 20])
  }

  function toggleTheme() {
    isLightMode.value = !isLightMode.value
    if (isLightMode.value) {
      showAlert('宣纸素雅画卷 · 已展开', '切换到温暖的水墨宣纸色调，墨色流转，风骨自现。', '🎨')
    } else {
      showAlert('暗夜光影大展 · 已激活', '切换到 teamLab 级深邃光影色调，高饱和发光粒子，天时重构。', '🌃')
    }
    updateSeasonColors()
  }

  function openImmersiveDetail(termKey: TermKey) {
    toggleSandbox(termKey)
    document.getElementById('interactive-sandbox')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function openTermDetail(termKey: TermKey) {
    // 背景同步该节气的季节光影与沙盒特效，弹层置于其上
    const season = solarTermsData[termKey].season
    if (season && season !== activeSeason.value) switchSeason(season)
    toggleSandbox(termKey)
    detailTermId.value = termKey
  }

  function closeTermDetail() {
    detailTermId.value = null
  }

  function setAudioPlaying(value: boolean) {
    audioPlaying.value = value
  }

  let rainEggHandler: (() => void) | null = null

  function registerRainEggHandler(fn: () => void) {
    rainEggHandler = fn
  }

  function triggerRainEgg() {
    rainEggHandler?.()
    showAlert('春雨贵如油', '‘好雨知时节，当春乃发生。’ 秘术唤雨完成，万物沐浴春晖粒子！', '☔')
  }

  function triggerJingzheEgg() {
    showAlert('春雷苏万象', '‘雷动惊九野，万蛰出尘埃。’ 惊蛰天机雷声已响，唤醒百里深土昆虫与新绿！', '🦋')
    const flash = document.createElement('div')
    flash.className = 'fixed inset-0 bg-white/30 pointer-events-none z-50 animate-pulse duration-100'
    document.body.appendChild(flash)
    window.setTimeout(() => flash.remove(), 700)
  }

  watch(isLightMode, () => {
    applyThemeClass()
    updateSeasonColors()
  })

  applyThemeClass()
  updateSeasonColors()
  updateHeroForSeason(activeSeason.value)

  window.setTimeout(() => {
    showPreloader.value = false
  }, 2500)

  // 全局水墨点击反馈（provideAppContext 在 App.vue setup 中调用，生命周期与应用一致）
  window.addEventListener('pointerdown', onGlobalPointerDown)
  onUnmounted(() => {
    window.removeEventListener('pointerdown', onGlobalPointerDown)
  })

  const ctx: AppContext = {
    isLightMode,
    activeSeason,
    activeSandboxMode,
    sandboxData,
    heroTag,
    heroAccent,
    alert,
    ripples,
    audioPlaying,
    showPreloader,
    detailTermId,
    particlesEnabled,
    toggleParticles,
    toggleTheme,
    switchSeason,
    toggleSandbox,
    openImmersiveDetail,
    openTermDetail,
    closeTermDetail,
    showAlert,
    closeAlert,
    setAudioPlaying,
    updateSeasonColors,
    registerRainEggHandler,
    triggerRainEgg,
    triggerJingzheEgg,
  }

  provide(APP_KEY, ctx)
  return ctx
}

export function useAppContext() {
  const ctx = inject(APP_KEY)
  if (!ctx) throw new Error('useAppContext must be used within App')
  return ctx
}

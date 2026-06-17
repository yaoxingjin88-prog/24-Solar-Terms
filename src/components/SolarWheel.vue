<template>
  <div
    class="wheel-area"
    tabindex="0"
    role="application"
    aria-label="二十四节气轮盘，可拖动或使用方向键浏览"
    @mouseleave="onAreaLeave"
    @keydown="onKeydown"
  >
    <Transition name="guide">
      <div v-if="showGuide" class="wheel-guide" @click="dismissGuide">
        <span class="guide-hand" aria-hidden="true">👆</span>
        <p>拖动轮盘 · 悬停预览 · 点击唤醒沙盒</p>
      </div>
    </Transition>

    <div class="wheel-stack">
      <div
        class="wheel-wrap"
        @mousemove="onWheelMouseMove"
        @mouseenter="onWheelEnter"
      >
        <Transition name="panel">
          <aside
            v-if="hoverTerm"
            class="term-panel hologram-panel"
            :class="{ 'panel-left': panelOnLeft }"
            @mouseenter="onCardEnter"
            @mouseleave="onCardLeave"
          >
            <span class="panel-date">{{ hoverTerm.dateRange ?? hoverTerm.date }}</span>
            <strong>{{ hoverTerm.title }}</strong>
            <p>{{ hoverTerm.summary ?? hoverTerm.desc }}</p>
            <span v-if="hoverTerm.yi?.length" class="panel-yi">宜 {{ hoverTerm.yi[0] }}</span>
          </aside>
        </Transition>

        <svg class="top-notch" viewBox="0 0 16 20" aria-hidden="true">
          <polygon points="8,2 15,10 8,18 1,10" fill="var(--active-color)" />
        </svg>
        <div class="ring ring-outer" aria-hidden="true" />
        <div class="ring ring-mid" aria-hidden="true" />
        <div
          ref="wheelRef"
          class="wheel"
          :class="{ dragging, 'no-transition': dragging || autoSpinning }"
          :style="{ transform: `rotate(${rotation}deg)`, '--wheel-rot': `${rotation}deg` }"
          @mousedown="onDragStart"
          @touchstart.passive="onTouchStart"
        >
          <button
            v-for="(term, index) in terms"
            :key="term.id"
            :data-term-id="term.id"
            class="wheel-item"
            :class="{
              hovered: term.id === hoveredId,
              current: term.id === topTermId && term.id !== hoveredId,
            }"
            :style="itemStyle(index)"
            @click.stop="emit('select', term.id!)"
          >
            <TermGlyphIcon :term-id="term.id!" class="wheel-glyph" />
            <span class="name">{{ term.title }}</span>
          </button>
          <div class="wheel-center">
            <span class="center-season">{{ seasonLabels[displayTerm.season ?? 'spring'] }}</span>
            <strong>{{ displayTerm.title }}</strong>
            <span class="center-hint">第 {{ displayTerm.order }} 节气</span>
          </div>
        </div>
      </div>
    </div>

    <div class="mobile-term-strip" aria-label="节气快捷列表">
      <button
        v-for="term in terms"
        :key="term.id"
        class="strip-item"
        :class="{ active: term.id === hoveredId || term.id === topTermId }"
        @mouseenter="onItemEnter(term.id!)"
        @click="emit('select', term.id!)"
      >
        {{ term.title }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { getCurrentTermKey, getTermDataById, solarTermsList } from '@/data'
import type { Season, TermKey } from '@/types'
import TermGlyphIcon from '@/components/TermGlyphIcon.vue'
import { playCue, vibrate } from '@/composables/useAudio'

const props = withDefaults(
  defineProps<{ activeId?: TermKey; autoRotate?: boolean }>(),
  { autoRotate: true },
)
const emit = defineEmits<{ select: [id: TermKey] }>()

const terms = solarTermsList

const seasonLabels: Record<Season, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
}

const wheelRef = ref<HTMLElement | null>(null)
const rotation = ref(0)
const dragging = ref(false)
const autoSpinning = ref(false)
const startAngle = ref(0)
const startRotation = ref(0)
const hoverId = ref<TermKey | null>(null)
const pointerOnWheel = ref(false)
const pointerOnCard = ref(false)
const showGuide = ref(!localStorage.getItem('solar-wheel-guide-dismissed'))
const panelOnLeft = ref(false)
let lastPointerX = 0
let lastPointerY = 0

let rafId = 0
let snapRaf = 0
let resumeTimer = 0
const SPIN_SPEED = 0.14
const RING_INNER = 88
const RING_OUTER = 168
const ITEM_RADIUS = 132

const hoveredId = computed(() => hoverId.value)

/** 顶部指针当前对准的节气（与 rotation 唯一绑定） */
const topTermId = computed(() => terms[indexFromRotation(rotation.value)].id as TermKey)

const hoverTerm = computed(() => (hoveredId.value ? getTermDataById(hoveredId.value) : null))

/** 中心大字始终显示顶部指针对准的节气 */
const displayTerm = computed(() => getTermDataById(topTermId.value))

const step = 360 / terms.length

/** CSS 为先 translate 再 rotate，节气 i 在屏幕上的角度 */
function itemScreenAngle(index: number, rot = rotation.value) {
  return normalizeDeg(-90 + index * step + rot)
}

function itemStyle(index: number) {
  const angle = index * step
  return {
    '--item-angle': `${angle}deg`,
    transform: `rotate(${angle}deg) translate(0, -${ITEM_RADIUS}px)`,
  }
}

function normalizeDeg(deg: number) {
  return ((deg % 360) + 360) % 360
}

function angularDist(a: number, b: number) {
  const diff = Math.abs(normalizeDeg(a) - normalizeDeg(b))
  return diff > 180 ? 360 - diff : diff
}

function indexFromRotation(rot: number) {
  const idx = Math.round(-rot / step)
  return ((idx % terms.length) + terms.length) % terms.length
}

function termUnderMouse(clientX: number, clientY: number): TermKey | null {
  const wheel = wheelRef.value
  if (!wheel) return null

  const rect = wheel.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const dist = Math.hypot(clientX - cx, clientY - cy)
  if (dist < RING_INNER || dist > RING_OUTER) return null

  return termUnderMouseByAngle(clientX, clientY)
}

/** 仅在鼠标落在圆环空白处时作兜底 */
function termUnderMouseByAngle(clientX: number, clientY: number): TermKey | null {
  const mouseAngle = getAngle(clientX, clientY)

  let bestIdx = 0
  let bestDist = Infinity
  for (let i = 0; i < terms.length; i += 1) {
    const diff = angularDist(mouseAngle, itemScreenAngle(i))
    if (diff < bestDist) {
      bestDist = diff
      bestIdx = i
    }
  }
  if (bestDist > step * 0.55) return null
  return terms[bestIdx].id as TermKey
}

function onItemEnter(id: TermKey) {
  if (dragging.value || autoSpinning.value) return
  setHover(id)
}

function setHover(id: TermKey | null) {
  if (hoverId.value === id) return
  hoverId.value = id
}

function updateHoverFromPointer(clientX: number, clientY: number) {
  lastPointerX = clientX
  lastPointerY = clientY
  const newId = termUnderMouse(clientX, clientY)
  if (newId !== hoverId.value) {
    const wheel = wheelRef.value
    if (wheel) {
      const rect = wheel.getBoundingClientRect()
      panelOnLeft.value = clientX < rect.left + rect.width / 2
    }
  }
  setHover(newId)
}

function dismissGuide() {
  showGuide.value = false
  localStorage.setItem('solar-wheel-guide-dismissed', '1')
}

function onKeydown(e: KeyboardEvent) {
  dismissGuide()
  stopAutoSpin()
  const idx = terms.findIndex(t => t.id === (hoverId.value ?? topTermId.value))
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault()
    const next = terms[(idx + 1) % terms.length]
    springSnapTo(next.id as TermKey, false, true)
    setHover(next.id as TermKey)
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault()
    const prev = terms[(idx - 1 + terms.length) % terms.length]
    springSnapTo(prev.id as TermKey, false, true)
    setHover(prev.id as TermKey)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    emit('select', (hoverId.value ?? topTermId.value))
  }
}

function syncHoverWhileSpinning() {
  if (!pointerOnWheel.value || dragging.value) return
  updateHoverFromPointer(lastPointerX, lastPointerY)
}

function onWheelEnter() {
  pointerOnWheel.value = true
}

function onWheelMouseMove(e: MouseEvent) {
  if (dragging.value) return
  pointerOnWheel.value = true
  updateHoverFromPointer(e.clientX, e.clientY)
}

function onCardEnter() {
  pointerOnCard.value = true
}

function onCardLeave() {
  pointerOnCard.value = false
  if (!pointerOnWheel.value) setHover(null)
}

function onAreaLeave() {
  pointerOnWheel.value = false
  pointerOnCard.value = false
  setHover(null)
}

function springSnapTo(id: TermKey, resumeSpin = true, cue = false) {
  const index = terms.findIndex(t => t.id === id)
  if (index < 0) return
  const target = -(index * step)
  cancelAnimationFrame(snapRaf)
  let vel = (target - rotation.value) * 0.18
  function animate() {
    const diff = target - rotation.value
    vel += diff * 0.14
    vel *= 0.78
    rotation.value += vel
    if (Math.abs(diff) > 0.08 || Math.abs(vel) > 0.08) {
      snapRaf = requestAnimationFrame(animate)
    } else {
      rotation.value = target
      if (cue) {
        playCue('snap')   // 吸附到位的清脆反馈
        vibrate(30)
      }
      if (resumeSpin) scheduleResumeAutoSpin()
    }
  }
  snapRaf = requestAnimationFrame(animate)
}

function snapToTerm(id: TermKey) {
  springSnapTo(id, false)
}

function getAngle(clientX: number, clientY: number) {
  const el = wheelRef.value
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI)
}

function startAutoSpin() {
  if (!props.autoRotate) return
  autoSpinning.value = true
}

function stopAutoSpin() {
  autoSpinning.value = false
}

function scheduleResumeAutoSpin() {
  window.clearTimeout(resumeTimer)
  resumeTimer = window.setTimeout(() => {
    if (!dragging.value) startAutoSpin()
  }, 400)
}

function tick() {
  if (autoSpinning.value && !dragging.value) {
    rotation.value += SPIN_SPEED
    syncHoverWhileSpinning()
  }
  rafId = requestAnimationFrame(tick)
}

function onDragStart(e: MouseEvent) {
  dismissGuide()
  stopAutoSpin()
  cancelAnimationFrame(snapRaf)
  dragging.value = true
  startAngle.value = getAngle(e.clientX, e.clientY)
  startRotation.value = rotation.value
}

function onTouchStart(e: TouchEvent) {
  stopAutoSpin()
  const t = e.touches[0]
  dragging.value = true
  startAngle.value = getAngle(t.clientX, t.clientY)
  startRotation.value = rotation.value
}

function onMove(clientX: number, clientY: number) {
  if (!dragging.value) return
  const angle = getAngle(clientX, clientY)
  rotation.value = startRotation.value + (angle - startAngle.value)
}

function onEnd() {
  if (!dragging.value) return
  dragging.value = false
  springSnapTo(terms[indexFromRotation(rotation.value)].id as TermKey, true, true)
}

function onMouseMove(e: MouseEvent) {
  onMove(e.clientX, e.clientY)
}

function onTouchMove(e: TouchEvent) {
  const t = e.touches[0]
  onMove(t.clientX, t.clientY)
}

onMounted(() => {
  snapToTerm(props.activeId ?? getCurrentTermKey())
  startAutoSpin()
  rafId = requestAnimationFrame(tick)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onEnd)
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('touchend', onEnd)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  cancelAnimationFrame(snapRaf)
  window.clearTimeout(resumeTimer)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onEnd)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('touchend', onEnd)
})

watch(() => props.activeId, (id) => {
  if (id) snapToTerm(id)
})
</script>

<style scoped>
.wheel-area {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 32px auto;
  outline: none;
}

.wheel-area:focus-visible .wheel-wrap {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--active-color) 30%, transparent);
  border-radius: 50%;
}

.wheel-guide {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 6;
  transform: translate(-50%, -50%);
  padding: 14px 22px;
  border-radius: 999px;
  background: var(--chat-bg);
  backdrop-filter: blur(12px);
  border: 1px solid var(--active-color);
  color: var(--text-title);
  font-size: 13px;
  letter-spacing: 0.08em;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--active-glow);
  animation: guidePulse 2s ease-in-out infinite;
  pointer-events: auto;
}

.wheel-guide .guide-hand {
  animation: handBounce 1.2s ease-in-out infinite;
}

.guide-enter-active, .guide-leave-active { transition: opacity 0.35s ease; }
.guide-enter-from, .guide-leave-to { opacity: 0; }

@keyframes guidePulse {
  0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--active-color) 35%, transparent); }
  50% { box-shadow: 0 0 0 12px transparent; }
}

@keyframes handBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.wheel-stack {
  position: relative;
  display: flex;
  justify-content: center;
  max-width: 100%;
}

.wheel-wrap {
  position: relative;
  display: grid;
  place-items: center;
  width: 402px;
  height: 402px;
  max-width: 100%;
  flex-shrink: 0;
}

.top-notch {
  position: absolute;
  top: 10px;
  left: 50%;
  z-index: 4;
  transform: translateX(-50%);
  width: 16px;
  height: 20px;
  pointer-events: none;
  filter: drop-shadow(0 0 6px var(--active-color));
}

.ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.ring-outer {
  width: 402px;
  height: 402px;
  border: 1px dashed color-mix(in srgb, var(--active-color) 22%, transparent);
}

.ring-mid {
  width: 368px;
  height: 368px;
  border: 1px solid var(--panel-border);
}

.wheel {
  position: relative;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  border: 1px solid var(--panel-border);
  background: var(--panel-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: var(--panel-shadow), 0 0 30px color-mix(in srgb, var(--active-color) 18%, transparent);
  cursor: grab;
  user-select: none;
}

.wheel.dragging,
.wheel:active {
  cursor: grabbing;
}

.wheel-item {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 52px;
  height: 52px;
  margin: -26px 0 0 -26px;
  border-radius: 50%;
  background: var(--box-bg);
  border: 1px solid var(--panel-border);
  color: var(--text-body);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  z-index: 1;
  cursor: pointer;
}

.wheel-item::before {
  content: '';
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  pointer-events: auto;
}

.wheel-item .wheel-glyph {
  transform: rotate(calc(-1 * var(--item-angle) - var(--wheel-rot, 0deg)));
}

.wheel-item .name {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 13px;
  letter-spacing: 0.05em;
  pointer-events: none;
  display: inline-block;
  line-height: 1;
  transform: rotate(calc(-1 * var(--item-angle) - var(--wheel-rot, 0deg)));
}

.wheel-item.hovered {
  background: var(--active-color);
  color: var(--active-bg);
  border-color: transparent;
  box-shadow: var(--active-glow);
  z-index: 3;
}

.wheel-item.current:not(.hovered) {
  border-color: var(--active-color);
  box-shadow: 0 0 10px color-mix(in srgb, var(--active-color) 45%, transparent);
}

.wheel-center {
  position: absolute;
  inset: 100px;
  border-radius: 50%;
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  box-shadow:
    inset 0 0 24px color-mix(in srgb, var(--active-color) 12%, transparent),
    0 0 0 6px color-mix(in srgb, var(--active-color) 8%, transparent),
    0 0 0 7px color-mix(in srgb, var(--active-color) 30%, transparent);
  transform: rotate(calc(-1 * var(--wheel-rot, 0deg)));
  z-index: 2;
}

.wheel-center .center-season {
  font-size: 12px;
  color: var(--active-color);
  letter-spacing: 0.28em;
}

.wheel-center .center-hint {
  margin-top: 8px;
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.12em;
}

.wheel-center strong {
  margin-top: 4px;
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 40px;
  font-weight: 400;
  color: var(--text-title);
  line-height: 1;
  text-shadow: 0 0 14px color-mix(in srgb, var(--active-color) 35%, transparent);
}

.term-panel {
  position: absolute;
  top: 50%;
  z-index: 6;
  width: min(240px, 70vw);
  padding: 16px 20px;
  border-radius: 16px;
  text-align: left;
  transform: translateY(-50%);
  left: calc(100% + 16px);
  pointer-events: auto;
}

.term-panel.panel-left {
  left: auto;
  right: calc(100% + 16px);
}

.term-panel .panel-date {
  font-size: 12px;
  color: var(--text-muted);
}

.term-panel strong {
  display: block;
  margin: 6px 0;
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 24px;
  letter-spacing: 0.1em;
  color: var(--text-title);
}

.term-panel p {
  font-size: 13px;
  color: var(--text-body);
  line-height: 1.65;
}

.term-panel .panel-yi {
  display: inline-block;
  margin-top: 10px;
  font-size: 12px;
  color: var(--active-color);
}

.panel-enter-active,
.panel-leave-active {
  transition: opacity 0.22s ease;
}

.panel-enter-from,
.panel-leave-to {
  opacity: 0;
}

.mobile-term-strip {
  display: none;
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  gap: 8px;
  padding: 12px 4px 0;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.mobile-term-strip::-webkit-scrollbar { height: 4px; }

.strip-item {
  flex: 0 0 auto;
  scroll-snap-align: start;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--panel-border);
  background: var(--box-bg);
  color: var(--text-body);
  font-size: 13px;
  font-family: 'Ma Shan Zheng', cursive;
}

.strip-item.active {
  background: var(--active-color);
  color: var(--active-bg);
  border-color: transparent;
  box-shadow: var(--active-glow);
}

@media (max-width: 860px) {
  .term-panel {
    left: 50%;
    right: auto;
    top: calc(100% + 12px);
    transform: translateX(-50%);
    width: min(340px, 92vw);
    text-align: center;
  }

  .term-panel.panel-left {
    left: 50%;
    right: auto;
    transform: translateX(-50%);
  }
}

@media (max-width: 640px) {
  .mobile-term-strip {
    display: flex;
  }

  .term-panel {
    display: none;
  }
}

@media (max-width: 480px) {
  .wheel-wrap {
    width: min(340px, 92vw);
    height: min(340px, 92vw);
  }

  .ring-outer {
    width: min(402px, 108vw);
    height: min(402px, 108vw);
  }

  .ring-mid {
    width: min(368px, 99vw);
    height: min(368px, 99vw);
  }

  .wheel {
    width: min(340px, 92vw);
    height: min(340px, 92vw);
  }

  .wheel-center strong {
    font-size: 32px;
  }
}
</style>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useAppContext } from '@/composables/useAppContext'
import { adviceLabels, getDaysToTerm, solarTermsData, type AdviceType } from '@/data'
import SolarWheelMini from '@/components/TermTimelineRing.vue'
import AtmosphereEffect from '@/components/AtmosphereEffect.vue'
import MountainLayer from '@/components/MountainLayer.vue'
import type { Season, TermKey } from '@/types'

const { detailTermId, closeTermDetail, openTermDetail, showAlert } = useAppContext()

const term = computed(() => (detailTermId.value ? solarTermsData[detailTermId.value] : null))

/** 距该节气起始日的倒计时（正当时令则显示「正值时令」） */
const countdown = computed(() => (detailTermId.value ? getDaysToTerm(detailTermId.value) : null))

/** 当前节气所属季节，驱动远山配色 */
const detailSeason = computed<Season>(() => term.value?.season ?? 'spring')

const seasonLabels: Record<string, string> = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' }

const poemLines = computed(() => {
  const poem = term.value?.poem ?? ''
  return poem.length > 12
    ? [poem.slice(0, Math.ceil(poem.length / 2)), poem.slice(Math.ceil(poem.length / 2))]
    : [poem]
})

/* ---------- 逐字入场动画 ---------- */
// 每次打开/切换节气都自增，配合 :key 重新触发标题与诗词的浮现动画
const animKey = ref(0)
const titleChars = computed(() => (term.value?.title ?? '').split(''))
// 第 i 行之前累计的字符数，让诗词逐字依次显现（跨行连续延迟）
function poemOffset(lineIndex: number) {
  let offset = 0
  for (let k = 0; k < lineIndex; k++) offset += poemLines.value[k].length
  return offset
}

/* ---------- 朗读 ---------- */
const reading = ref(false)
function toggleRead() {
  if (!term.value) return
  if (reading.value || window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel()
    reading.value = false
    return
  }
  const u = new SpeechSynthesisUtterance(term.value.poem)
  u.lang = 'zh-CN'
  u.rate = 0.72
  u.onend = () => { reading.value = false }
  u.onerror = () => { reading.value = false }
  window.speechSynthesis.speak(u)
  reading.value = true
}

/* ---------- 收藏 ---------- */
const BOOKMARK_KEY = 'solar-term-bookmark'
function loadBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARK_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch { return [] }
}
const bookmarked = ref(false)
function syncBookmark() {
  bookmarked.value = detailTermId.value ? loadBookmarks().includes(detailTermId.value) : false
}
function toggleBookmark() {
  if (!detailTermId.value) return
  const list = loadBookmarks().filter(id => id !== detailTermId.value)
  if (bookmarked.value) {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list))
    bookmarked.value = false
  } else {
    list.unshift(detailTermId.value)
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list.slice(0, 8)))
    bookmarked.value = true
  }
}

/* ---------- 节气海报（canvas 简版导出） ---------- */
const sharing = ref(false)
async function sharePoster() {
  if (!term.value || sharing.value) return
  sharing.value = true
  try {
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--active-color').trim() || '#85e3b3'
    const W = 600, H = 800
    const c = document.createElement('canvas')
    c.width = W; c.height = H
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#0a0f1a'
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = accent
    ctx.globalAlpha = 0.12
    ctx.fillRect(0, 0, W, 220)
    ctx.globalAlpha = 1
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff'
    ctx.font = '120px "Ma Shan Zheng", serif'
    ctx.fillText(term.value.title, W / 2, 320)
    ctx.fillStyle = accent
    ctx.font = '22px serif'
    ctx.fillText(`${term.value.pinyin ?? ''}  ·  第 ${term.value.order} 节气`, W / 2, 380)
    ctx.fillStyle = '#cbd5e1'
    ctx.font = '24px "Ma Shan Zheng", serif'
    poemLines.value.forEach((line, i) => ctx.fillText(line, W / 2, 470 + i * 44))
    ctx.fillStyle = '#94a3b8'
    ctx.font = '16px serif'
    ctx.fillText(term.value.dateRange ?? term.value.date, W / 2, 620)
    ctx.fillText('二十四节气 · 触节气', W / 2, 740)

    const url = c.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = `节气-${term.value.title}.png`
    a.click()
    showAlert('节气海报已生成', `「${term.value.title}」海报已开始下载，留存这一份天时之美。`, '🎴')
  } finally {
    sharing.value = false
  }
}

const adviceSections = computed<{ type: AdviceType; items: string[] }[]>(() => {
  if (!term.value) return []
  return [
    { type: 'diet', items: term.value.diet ?? [] },
    { type: 'exercise', items: term.value.exercise ?? [] },
    { type: 'mood', items: term.value.mood ?? [] },
  ]
})

function onRingSelect(id: TermKey) {
  openTermDetail(id)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeTermDetail()
}

watch(detailTermId, (id) => {
  if (id) {
    animKey.value++
    syncBookmark()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
    if (reading.value) { window.speechSynthesis.cancel(); reading.value = false }
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
  window.speechSynthesis.cancel()
})
</script>

<template>
  <Transition name="detail-fade">
    <div v-if="term" class="detail-overlay" @click.self="closeTermDetail">
      <!-- 按节气的全屏背景：远山（随季节配色）+ 物候粒子氛围（随节气切换） -->
      <MountainLayer :season="detailSeason" />
      <AtmosphereEffect :term-id="detailTermId!" />

      <div class="detail-scroll">
        <div class="detail-panel hologram-panel">
          <button class="close-btn" aria-label="关闭" @click="closeTermDetail">✕</button>

          <div v-if="countdown" class="countdown">
            <template v-if="countdown.current">
              <span class="cd-dot" aria-hidden="true" />
              正值 <strong>{{ term.title }}</strong> 时令
            </template>
            <template v-else-if="countdown.days === 0">
              <span class="cd-dot" aria-hidden="true" />
              今日交 <strong>{{ term.title }}</strong>
            </template>
            <template v-else>
              距 <strong>{{ term.title }}</strong> 还有 <em>{{ countdown.days }}</em> 天
            </template>
          </div>

          <header class="detail-hero">
            <div class="hero-main">
              <p class="meta">
                {{ term.dateRange ?? term.date }} · {{ seasonLabels[term.season ?? 'spring'] }} · 五行 {{ term.element }}
              </p>
              <h2 :key="`title-${animKey}`" class="title font-calligraphy">
                <span
                  v-for="(ch, i) in titleChars"
                  :key="i"
                  class="title-char"
                  :style="{ animationDelay: `${i * 0.12}s` }"
                >{{ ch }}</span>
              </h2>
              <p class="pinyin">{{ term.pinyin }} · 第 {{ term.order }} 节气</p>

              <div class="poem-wrap">
                <blockquote :key="`poem-${animKey}`" class="poem-block">
                  <p v-for="(line, i) in poemLines" :key="i" class="poem-line">
                    <span
                      v-for="(ch, j) in line.split('')"
                      :key="j"
                      class="poem-char"
                      :style="{ animationDelay: `${0.5 + (poemOffset(i) + j) * 0.06}s` }"
                    >{{ ch }}</span>
                  </p>
                </blockquote>
                <button class="read-btn" :class="{ reading }" @click="toggleRead">
                  <span v-if="!reading">▶</span><span v-else>❚❚</span>
                  <span>{{ reading ? '停止' : '朗读' }}</span>
                </button>
              </div>

              <p class="summary">{{ term.summary ?? term.desc }}</p>

              <div class="tag-list">
                <span v-for="y in term.yi" :key="y" class="tag yi">宜 {{ y }}</span>
                <span v-for="j in term.ji" :key="j" class="tag ji">忌 {{ j }}</span>
              </div>

              <div class="actions">
                <button class="btn btn-primary" @click="toggleBookmark">
                  {{ bookmarked ? '已收藏' : '收藏宜忌' }}
                </button>
                <button class="btn btn-ghost" :disabled="sharing" @click="sharePoster">
                  {{ sharing ? '生成中…' : '生成节气海报' }}
                </button>
                <button class="btn btn-ghost" @click="closeTermDetail">返回轮盘</button>
              </div>
            </div>

            <aside class="hero-side">
              <h3 class="block-title">三候</h3>
              <ul class="sanhou-list">
                <li v-for="(h, i) in term.sanhou" :key="i" class="sanhou-item">
                  <span class="sanhou-idx">{{ ['初候', '二候', '三候'][i] }}</span>
                  <span class="sanhou-text">{{ h }}</span>
                </li>
              </ul>
              <h3 class="block-title ring-title">节气年轮</h3>
              <SolarWheelMini :active-id="detailTermId!" @select="onRingSelect" />
            </aside>
          </header>

          <section class="advice-entry">
            <h2 class="block-title">养生指引</h2>
            <div class="advice-grid">
              <div v-for="sec in adviceSections" :key="sec.type" class="advice-card">
                <span class="advice-icon">{{ adviceLabels[sec.type].icon }}</span>
                <strong>{{ adviceLabels[sec.type].title }}</strong>
                <p class="advice-desc">{{ adviceLabels[sec.type].desc }}</p>
                <ul class="advice-items">
                  <li v-for="(item, i) in sec.items" :key="i">{{ item }}</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.detail-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  /* 半透明以透出远山与节气粒子背景；面板自身玻璃底保证可读性 */
  background: color-mix(in srgb, var(--active-bg) 42%, transparent);
  backdrop-filter: blur(2px);
  overflow-y: auto;
}

.detail-scroll {
  position: relative;
  z-index: 2;
  min-height: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 16px;
}

.detail-panel {
  position: relative;
  width: min(1040px, 100%);
  border-radius: 28px;
  padding: 40px 40px 44px;
  animation: panelUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes panelUp {
  from { opacity: 0; transform: translateY(24px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.close-btn {
  position: absolute;
  top: 18px;
  right: 20px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--panel-border);
  background: var(--box-bg);
  color: var(--text-body);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.close-btn:hover { background: var(--active-color); color: var(--active-bg); }

.countdown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 22px;
  padding: 10px 18px;
  border-radius: 999px;
  background: var(--box-bg);
  border: 1px solid var(--panel-border);
  font-size: 14px;
  color: var(--text-body);
}
.countdown strong {
  color: var(--text-title);
  font-weight: 600;
  margin: 0 2px;
}
.countdown em {
  font-style: normal;
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 26px;
  line-height: 1;
  color: var(--active-color);
  margin: 0 4px;
  text-shadow: 0 0 14px color-mix(in srgb, var(--active-color) 35%, transparent);
}
.cd-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--active-color);
  box-shadow: 0 0 8px var(--active-color);
  animation: cdPulse 1.8s ease-in-out infinite;
}
@keyframes cdPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
}

.detail-hero {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 36px;
}

.meta { font-size: 13px; color: var(--text-muted); letter-spacing: 0.08em; }

.title {
  font-size: 64px;
  line-height: 1.1;
  margin: 6px 0 2px;
  color: var(--text-title);
  text-shadow: 0 0 24px color-mix(in srgb, var(--active-color) 35%, transparent);
}

.title-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.28em) scale(1.4);
  filter: blur(8px);
  animation: titleInk 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes titleInk {
  0% { opacity: 0; transform: translateY(0.28em) scale(1.4); filter: blur(8px); }
  60% { opacity: 1; filter: blur(0); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}

.pinyin { font-size: 14px; color: var(--text-muted); letter-spacing: 0.12em; }

.poem-wrap { position: relative; width: fit-content; margin: 26px 0 20px; }

.poem-block {
  margin: 0;
  padding: 18px 22px;
  border-radius: 12px;
  background: var(--box-bg);
  border: 1px solid var(--panel-border);
  writing-mode: vertical-rl;
  text-orientation: mixed;
  display: flex;
  gap: 16px;
  min-height: 130px;
}

.poem-line {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: clamp(22px, 2.4vw, 30px);
  letter-spacing: 0.18em;
  color: var(--text-title);
  line-height: 1.8;
}

.poem-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.3em);
  filter: blur(4px);
  animation: poemReveal 0.55s ease forwards;
}

@keyframes poemReveal {
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.read-btn {
  position: absolute;
  bottom: -14px;
  right: -10px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--chat-bg);
  backdrop-filter: blur(8px);
  border: 1px solid var(--panel-border);
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
}
.read-btn:hover, .read-btn.reading { color: var(--active-color); border-color: var(--active-color); }

.summary { color: var(--text-body); line-height: 1.85; margin-bottom: 18px; }

.tag-list { display: flex; flex-wrap: wrap; gap: 8px; }
.tag {
  font-size: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--panel-border);
}
.tag.yi { color: var(--active-color); background: color-mix(in srgb, var(--active-color) 8%, transparent); }
.tag.ji { color: #e08a8a; background: rgba(224, 138, 138, 0.08); }

.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
.btn {
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid var(--panel-border);
  transition: transform 0.18s, box-shadow 0.2s, background 0.2s;
}
.btn:hover { transform: translateY(-1px); }
.btn-primary {
  background: var(--active-color);
  color: var(--active-bg);
  border-color: transparent;
  box-shadow: var(--active-glow);
}
.btn-ghost { background: var(--box-bg); color: var(--text-body); }
.btn:disabled { opacity: 0.6; cursor: default; transform: none; }

.block-title {
  font-family: 'Ma Shan Zheng', cursive;
  letter-spacing: 0.18em;
  font-size: 20px;
  color: var(--text-title);
  margin-bottom: 14px;
}
.ring-title { margin-top: 28px; }

.sanhou-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.sanhou-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--box-bg);
  border: 1px solid var(--panel-border);
}
.sanhou-idx {
  font-size: 11px;
  color: var(--active-color);
  border: 1px solid color-mix(in srgb, var(--active-color) 40%, transparent);
  border-radius: 6px;
  padding: 2px 8px;
  flex-shrink: 0;
}
.sanhou-text { color: var(--text-body); font-size: 15px; }

.advice-entry { margin-top: 40px; }
.advice-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.advice-card {
  padding: 22px 20px;
  border-radius: 18px;
  background: var(--box-bg);
  border: 1px solid var(--panel-border);
  transition: transform 0.25s, box-shadow 0.25s;
}
.advice-card:hover { transform: translateY(-4px); box-shadow: var(--active-glow); }
.advice-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--active-color);
  color: var(--active-bg);
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 18px;
  margin-bottom: 14px;
}
.advice-card strong { display: block; font-size: 18px; color: var(--text-title); letter-spacing: 0.08em; }
.advice-desc { font-size: 12px; color: var(--text-muted); margin: 4px 0 12px; }
.advice-items { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.advice-items li {
  position: relative;
  padding-left: 16px;
  font-size: 13px;
  color: var(--text-body);
  line-height: 1.6;
}
.advice-items li::before {
  content: '·';
  position: absolute;
  left: 4px;
  color: var(--active-color);
}

.detail-fade-enter-active, .detail-fade-leave-active { transition: opacity 0.3s ease; }
.detail-fade-enter-from, .detail-fade-leave-to { opacity: 0; }

@media (max-width: 860px) {
  .detail-panel { padding: 32px 20px 36px; }
  .detail-hero { grid-template-columns: 1fr; gap: 24px; }
  .title { font-size: 52px; }
  .advice-grid { grid-template-columns: 1fr; }
  .poem-wrap { width: 100%; }
  .poem-block { writing-mode: horizontal-tb; flex-direction: column; width: 100%; }
}
</style>

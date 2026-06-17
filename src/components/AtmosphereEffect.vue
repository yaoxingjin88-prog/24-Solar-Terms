<template>
  <canvas ref="canvasRef" class="atmosphere-canvas" aria-hidden="true" />
</template>

<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { getAtmosphereForTerm, type AtmosphereKind } from '@/data'
import type { TermKey } from '@/types'

const props = defineProps<{ termId: TermKey }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let rafId = 0
let particles: Particle[] = []
let kinds: AtmosphereKind[] = []
let w = 0
let h = 0

interface Particle {
  kind: AtmosphereKind
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  phase: number
  rot: number
  depth: number
}

const COUNT: Record<AtmosphereKind, number> = {
  cloud: 10,
  rain: 200,
  snow: 140,
  star: 70,
  petal: 90,
  leaf: 72,
  sun: 36,
  mist: 16,
}

// Wind gust state
let windX = 0        // current extra horizontal force
let windTarget = 0   // target wind strength
let windTimer = 0

function scheduleGust() {
  const delay = 6000 + Math.random() * 12000
  windTimer = window.setTimeout(() => {
    windTarget = (Math.random() < 0.5 ? 1 : -1) * (1.5 + Math.random() * 3.5)
    window.setTimeout(() => { windTarget = 0 }, 1500 + Math.random() * 1500)
    scheduleGust()
  }, delay)
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function spawn(kind: AtmosphereKind, fillScreen = false): Particle {
  const p: Particle = {
    kind,
    x: rand(0, Math.max(w, 1)),
    y: rand(0, Math.max(h, 1)),
    vx: 0,
    vy: 0,
    size: rand(2, 6),
    alpha: rand(0.4, 0.9),
    phase: rand(0, Math.PI * 2),
    rot: rand(0, Math.PI * 2),
    depth: rand(0.3, 1),
  }
  switch (kind) {
    case 'cloud':
      p.size = rand(100, 190)
      p.vx = rand(0.12, 0.35)
      p.vy = rand(-0.03, 0.03)
      p.alpha = rand(0.30, 0.55)
      p.y = rand(0, h * 0.55)
      break
    case 'rain':
      p.size = rand(18, 36)
      p.vy = rand(11, 20)
      p.vx = rand(-2.2, -0.8)
      p.alpha = rand(0.35, 0.75)
      break
    case 'snow':
      p.depth = rand(0.3, 1)
      p.size = rand(3.5, 8) * (0.6 + p.depth * 0.7)
      p.vy = rand(0.5, 1.5) * (0.5 + p.depth * 0.6)
      p.vx = rand(-0.5, 0.5)
      p.alpha = rand(0.55, 0.98)
      p.y = fillScreen ? rand(0, h) : rand(-32, -8)
      break
    case 'star':
      p.size = rand(1.5, 4.5)
      p.alpha = rand(0.55, 1)
      p.y = rand(0, h * 0.7)
      break
    case 'petal':
      p.size = rand(9, 19)
      p.vy = rand(0.55, 1.65)
      p.vx = rand(-0.8, 0.8)
      p.alpha = rand(0.65, 0.96)
      p.y = fillScreen ? rand(0, h) : rand(-32, -8)
      break
    case 'leaf':
      p.size = rand(10, 20)
      p.vy = rand(0.65, 1.95)
      p.vx = rand(-1.0, 1.0)
      p.alpha = rand(0.60, 0.94)
      p.y = fillScreen ? rand(0, h) : rand(-32, -8)
      break
    case 'sun':
      p.size = rand(4, 11)
      p.vy = rand(-0.5, -1.2)
      p.vx = rand(-0.3, 0.3)
      p.alpha = rand(0.22, 0.52)
      p.y = rand(0, h * 0.7)
      break
    case 'mist':
      p.size = rand(160, 300)
      p.vx = rand(0.06, 0.20)
      p.vy = rand(-0.04, 0.04)
      p.alpha = rand(0.10, 0.24)
      p.y = rand(h * 0.25, h)
      break
  }
  return p
}

function buildParticles() {
  particles = []
  for (const kind of kinds) {
    const n = COUNT[kind]
    for (let i = 0; i < n; i += 1) {
      // First 70% fill screen so particles are visible immediately on load
      particles.push(spawn(kind, i < Math.floor(n * 0.70)))
    }
  }
}

// ─── Edge fade ────────────────────────────────────────────────
function edgeFade(p: Particle): number {
  const vz = 90
  const hz = 60
  const topF   = p.y < vz       ? Math.max(0, p.y / vz)           : 1
  const botF   = p.y > h - vz   ? Math.max(0, (h - p.y) / vz)    : 1
  const leftF  = p.x < hz       ? Math.max(0, p.x / hz)           : 1
  const rightF = p.x > w - hz   ? Math.max(0, (w - p.x) / hz)    : 1
  return Math.min(topF, botF, leftF, rightF)
}

// ─── Cloud ────────────────────────────────────────────────────
function drawCloud(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save()
  const ef = edgeFade(p)
  const s = p.size
  const a = p.alpha * ef
  const puffs = [
    { dx: 0,          dy: 0,          r: s * 0.40 },
    { dx:  s * 0.35,  dy: s * 0.05,   r: s * 0.32 },
    { dx: -s * 0.32,  dy: s * 0.08,   r: s * 0.28 },
    { dx:  s * 0.15,  dy: -s * 0.12,  r: s * 0.24 },
    { dx: -s * 0.08,  dy: -s * 0.10,  r: s * 0.20 },
  ]
  for (const puff of puffs) {
    const cx = p.x + puff.dx
    const cy = p.y + puff.dy
    const g = ctx.createRadialGradient(cx - puff.r * 0.12, cy - puff.r * 0.12, 0, cx, cy, puff.r)
    g.addColorStop(0,    `rgba(255,255,255,${a * 0.92})`)
    g.addColorStop(0.50, `rgba(242,246,255,${a * 0.58})`)
    g.addColorStop(1,    `rgba(215,228,248,0)`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, puff.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

// ─── Rain ─────────────────────────────────────────────────────
function drawRain(ctx: CanvasRenderingContext2D, p: Particle) {
  const ef = edgeFade(p)
  const g = ctx.createLinearGradient(p.x, p.y, p.x + p.vx * 2.5, p.y + p.size)
  g.addColorStop(0,    `rgba(160,185,225,0)`)
  g.addColorStop(0.28, `rgba(130,165,215,${p.alpha * ef * 0.82})`)
  g.addColorStop(1,    `rgba(100,145,205,${p.alpha * ef * 0.42})`)
  ctx.strokeStyle = g
  ctx.lineWidth = 1.2
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(p.x, p.y)
  ctx.lineTo(p.x + p.vx * 2.5, p.y + p.size)
  ctx.stroke()
}

// ─── Snowflake ────────────────────────────────────────────────
function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size
  const ef = edgeFade(p)
  const a = p.alpha * ef
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  ctx.strokeStyle = `rgba(215,238,255,${a})`
  ctx.lineWidth = Math.max(0.6, s * 0.12)
  ctx.lineCap = 'round'
  ctx.shadowColor = `rgba(255,255,255,${a * 0.95})`
  ctx.shadowBlur = s * 2.2
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -s)
    ctx.stroke()
    if (s > 2.5) {
      ctx.save()
      ctx.translate(0, -s * 0.38)
      ctx.beginPath()
      ctx.moveTo(-s * 0.27, -s * 0.17)
      ctx.lineTo(0, 0)
      ctx.lineTo(s * 0.27, -s * 0.17)
      ctx.stroke()
      ctx.restore()
    }
    if (s > 4.5) {
      ctx.save()
      ctx.translate(0, -s * 0.63)
      ctx.beginPath()
      ctx.moveTo(-s * 0.19, -s * 0.13)
      ctx.lineTo(0, 0)
      ctx.lineTo(s * 0.19, -s * 0.13)
      ctx.stroke()
      ctx.restore()
    }
  }
  if (s > 2) {
    ctx.beginPath()
    ctx.arc(0, 0, s * 0.15, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(235,248,255,${a * 0.9})`
    ctx.fill()
  }
  ctx.restore()
}

// ─── Star ─────────────────────────────────────────────────────
function drawStar(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const twinkle = 0.50 + 0.50 * Math.sin(t * 0.0031 + p.phase)
  const a = p.alpha * twinkle * edgeFade(p)
  ctx.save()
  ctx.translate(p.x, p.y)

  // Soft glow halo
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3.5)
  g.addColorStop(0,   `rgba(255,238,160,${a})`)
  g.addColorStop(0.4, `rgba(255,215,100,${a * 0.35})`)
  g.addColorStop(1,   'rgba(255,200,80,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, p.size * 3.5, 0, Math.PI * 2)
  ctx.fill()

  // Core
  ctx.shadowColor = `rgba(255,230,120,${a})`
  ctx.shadowBlur = p.size * 5
  ctx.fillStyle = `rgba(255,250,210,${a})`
  ctx.beginPath()
  ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2)
  ctx.fill()

  // Cross flare for brighter moments
  if (p.size > 2.5 && twinkle > 0.55) {
    const fl = p.size * 3.2 * twinkle
    ctx.strokeStyle = `rgba(255,242,185,${a * 0.38})`
    ctx.lineWidth = 0.9
    ctx.shadowBlur = 0
    ctx.beginPath()
    ctx.moveTo(-fl, 0); ctx.lineTo(fl, 0)
    ctx.moveTo(0, -fl); ctx.lineTo(0, fl)
    ctx.stroke()
  }
  ctx.restore()
}

// ─── Cherry Blossom Petal ─────────────────────────────────────
function drawPetal(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const ef = edgeFade(p)
  const a = p.alpha * ef
  ctx.save()
  ctx.translate(p.x, p.y)

  // Natural sway rotation (not constant spin — oscillates)
  const sway = p.phase + Math.sin(t * 0.0013 + p.phase * 1.7) * 0.78
  ctx.rotate(sway)

  const s = p.size

  // Petal radial gradient: white center → rose edge
  const grad = ctx.createRadialGradient(0, -s * 0.25, 0, 0, 0, s)
  grad.addColorStop(0,    `rgba(255,242,248,${a})`)
  grad.addColorStop(0.40, `rgba(248,180,200,${a * 0.95})`)
  grad.addColorStop(0.78, `rgba(232,130,165,${a * 0.82})`)
  grad.addColorStop(1,    `rgba(215,100,148,${a * 0.38})`)

  // Bezier petal silhouette
  ctx.beginPath()
  ctx.moveTo(0, -s * 0.92)
  ctx.bezierCurveTo( s * 0.58, -s * 0.72,  s * 0.66, -s * 0.04,  0,  s * 0.26)
  ctx.bezierCurveTo(-s * 0.66, -s * 0.04, -s * 0.58, -s * 0.72,  0, -s * 0.92)
  ctx.fillStyle = grad
  ctx.fill()

  // Central vein
  ctx.strokeStyle = `rgba(220,135,168,${a * 0.38})`
  ctx.lineWidth = Math.max(0.35, s * 0.065)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(0, -s * 0.78)
  ctx.quadraticCurveTo(s * 0.04, -s * 0.18, 0, s * 0.18)
  ctx.stroke()

  ctx.restore()
}

// ─── Autumn Leaf ─────────────────────────────────────────────
function drawLeaf(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const ef = edgeFade(p)
  const a = p.alpha * ef
  ctx.save()
  ctx.translate(p.x, p.y)

  // Heavier, slower sway than petal
  const sway = p.phase + Math.sin(t * 0.0010 + p.phase * 1.3) * 0.55
  ctx.rotate(sway)

  const s = p.size

  // Autumn gradient: gold tip → orange middle → deep red base
  const grad = ctx.createLinearGradient(0, -s, 0, s * 0.45)
  grad.addColorStop(0,    `rgba(228,178,42,${a})`)
  grad.addColorStop(0.38, `rgba(208,108,28,${a * 0.95})`)
  grad.addColorStop(0.75, `rgba(178,62,18,${a * 0.88})`)
  grad.addColorStop(1,    `rgba(140,38,8,${a * 0.48})`)

  // Organic leaf outline
  ctx.beginPath()
  ctx.moveTo(0, -s)
  ctx.bezierCurveTo( s * 0.54, -s * 0.64,  s * 0.72,  s * 0.02,  s * 0.26,  s * 0.40)
  ctx.bezierCurveTo( s * 0.12,  s * 0.56,  s * 0.04,  s * 0.50,  0,         s * 0.44)
  ctx.bezierCurveTo(-s * 0.04,  s * 0.50, -s * 0.12,  s * 0.56, -s * 0.26,  s * 0.40)
  ctx.bezierCurveTo(-s * 0.72,  s * 0.02, -s * 0.54, -s * 0.64,  0,        -s)
  ctx.fillStyle = grad
  ctx.fill()

  // Main vein
  ctx.strokeStyle = `rgba(155,72,18,${a * 0.45})`
  ctx.lineWidth = Math.max(0.5, s * 0.09)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(0, -s * 0.85)
  ctx.quadraticCurveTo(s * 0.05, -s * 0.08, 0, s * 0.36)
  ctx.stroke()

  // Side veins (only for larger leaves)
  if (s > 10) {
    ctx.lineWidth = Math.max(0.28, s * 0.048)
    ctx.strokeStyle = `rgba(155,72,18,${a * 0.20})`
    ctx.beginPath()
    ctx.moveTo(0, -s * 0.42); ctx.lineTo( s * 0.34, -s * 0.14)
    ctx.moveTo(0, -s * 0.42); ctx.lineTo(-s * 0.34, -s * 0.14)
    ctx.moveTo(0, -s * 0.12); ctx.lineTo( s * 0.40,  s * 0.16)
    ctx.moveTo(0, -s * 0.12); ctx.lineTo(-s * 0.40,  s * 0.16)
    ctx.stroke()
  }

  ctx.restore()
}

// ─── Sun mote ─────────────────────────────────────────────────
function drawSunMote(ctx: CanvasRenderingContext2D, p: Particle) {
  const ef = edgeFade(p)
  const a = p.alpha * ef
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8)
  g.addColorStop(0,   `rgba(255,218,75,${a})`)
  g.addColorStop(0.45, `rgba(255,195,55,${a * 0.38})`)
  g.addColorStop(1,   'rgba(255,180,40,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2)
  ctx.fill()
}

// ─── Mist ─────────────────────────────────────────────────────
function drawMist(ctx: CanvasRenderingContext2D, p: Particle) {
  const ef = edgeFade(p)
  const a = p.alpha * ef
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
  g.addColorStop(0,   `rgba(195,212,232,${a})`)
  g.addColorStop(0.55, `rgba(190,208,228,${a * 0.38})`)
  g.addColorStop(1,   'rgba(185,205,225,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.ellipse(p.x, p.y, p.size, p.size * 0.20, 0, 0, Math.PI * 2)
  ctx.fill()
}

// ─── Ambient overlays ─────────────────────────────────────────
function drawSunAmbience(ctx: CanvasRenderingContext2D) {
  const g = ctx.createRadialGradient(w * 0.75, h * 0.06, 0, w * 0.75, h * 0.06, Math.min(w, h) * 0.62)
  g.addColorStop(0,   'rgba(255,210,120,0.22)')
  g.addColorStop(0.4, 'rgba(255,190,90,0.10)')
  g.addColorStop(1,   'rgba(255,190,90,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function drawSeasonTint(ctx: CanvasRenderingContext2D) {
  const has = (k: AtmosphereKind) => kinds.includes(k)
  if (has('rain')) {
    ctx.fillStyle = 'rgba(80,105,140,0.08)'
    ctx.fillRect(0, 0, w, h)
  } else if (has('snow')) {
    ctx.fillStyle = 'rgba(175,195,225,0.09)'
    ctx.fillRect(0, 0, w, h)
  } else if (has('sun')) {
    ctx.fillStyle = 'rgba(255,190,100,0.06)'
    ctx.fillRect(0, 0, w, h)
  } else if (has('mist')) {
    ctx.fillStyle = 'rgba(160,175,195,0.06)'
    ctx.fillRect(0, 0, w, h)
  } else if (has('star')) {
    ctx.fillStyle = 'rgba(40,50,80,0.06)'
    ctx.fillRect(0, 0, w, h)
  }
}

// ─── Main loop ────────────────────────────────────────────────
let lastFrameTime = 0
let termDebounce = 0
const TARGET_MS = 1000 / 60

function tick(t: number) {
  const canvas = canvasRef.value
  if (!canvas || w <= 0 || h <= 0) {
    rafId = requestAnimationFrame(tick)
    return
  }
  if (t - lastFrameTime < TARGET_MS * 0.88) {
    rafId = requestAnimationFrame(tick)
    return
  }
  const dt = Math.min(2.2, (t - lastFrameTime) / TARGET_MS)
  lastFrameTime = t

  // smooth wind towards target
  windX += (windTarget - windX) * 0.04

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, w, h)
  drawSeasonTint(ctx)
  if (kinds.includes('sun')) drawSunAmbience(ctx)

  for (const p of particles) {
    const spd = dt
    // wind influence by particle type
    const windFactor =
      p.kind === 'petal' ? 1.4 :
      p.kind === 'leaf'  ? 1.1 :
      p.kind === 'snow'  ? 0.9 :
      p.kind === 'rain'  ? 0.5 :
      p.kind === 'cloud' ? 0.2 :
      0.3

    // ── Motion ──
    if (p.kind === 'snow') {
      p.y += p.vy * spd
      p.x += (p.vx + windX * windFactor + Math.sin(t * 0.0009 + p.phase) * 0.45) * spd
      p.rot += (0.004 + p.depth * 0.003) * spd
    } else if (p.kind === 'petal' || p.kind === 'leaf') {
      p.y += (p.vy + Math.sin(t * 0.0017 + p.phase * 1.1) * 0.30) * spd
      p.x += (p.vx + windX * windFactor + Math.sin(t * 0.0009 + p.phase) * 0.65) * spd
    } else {
      p.x += (p.vx + windX * windFactor) * spd
      p.y += p.vy * spd
    }

    // ── Boundary wrap ──
    if (p.kind === 'star' || p.kind === 'sun') {
      // static: no movement
    } else if (p.kind === 'cloud' || p.kind === 'mist') {
      if (p.x > w + p.size) {
        p.x = -p.size
        p.y = p.kind === 'cloud' ? rand(0, h * 0.55) : rand(h * 0.28, h)
      }
    } else if (p.y > h + 32) {
      // Recycle fallen particles from the top
      const fresh = spawn(p.kind, false)
      p.x = fresh.x; p.y = fresh.y
      p.vx = fresh.vx; p.vy = fresh.vy
      p.size = fresh.size; p.alpha = fresh.alpha
      p.phase = fresh.phase; p.rot = fresh.rot; p.depth = fresh.depth
    } else if (p.x > w + 16) {
      p.x = -16
    } else if (p.x < -16) {
      p.x = w + 16
    }

    // ── Draw ──
    switch (p.kind) {
      case 'cloud':  drawCloud(ctx, p);        break
      case 'rain':   drawRain(ctx, p);         break
      case 'snow':   drawSnowflake(ctx, p);    break
      case 'star':   drawStar(ctx, p, t);      break
      case 'petal':  drawPetal(ctx, p, t);     break
      case 'leaf':   drawLeaf(ctx, p, t);      break
      case 'sun':    drawSunMote(ctx, p);       break
      case 'mist':   drawMist(ctx, p);         break
    }
  }

  rafId = requestAnimationFrame(tick)
}

// ─── Lifecycle ────────────────────────────────────────────────
function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  w = window.innerWidth
  h = window.innerHeight
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = w * dpr
  canvas.height = h * dpr
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`
  const ctx = canvas.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  buildParticles()
}

function applyTerm(id: TermKey, soft = false) {
  kinds = getAtmosphereForTerm(id)
  if (w <= 0 || h <= 0) return
  const canvas = canvasRef.value
  if (!soft || !canvas) {
    buildParticles()
    return
  }
  canvas.style.opacity = '0.45'
  window.setTimeout(() => {
    buildParticles()
    if (canvas) canvas.style.opacity = '1'
  }, 260)
}

onMounted(async () => {
  await nextTick()
  applyTerm(props.termId)
  resize()
  window.addEventListener('resize', resize)
  rafId = requestAnimationFrame(tick)
  scheduleGust()
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  window.clearTimeout(termDebounce)
  window.clearTimeout(windTimer)
  window.removeEventListener('resize', resize)
})

watch(() => props.termId, (id) => {
  window.clearTimeout(termDebounce)
  termDebounce = window.setTimeout(() => applyTerm(id, true), 180)
})
</script>

<style scoped>
.atmosphere-canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  transition: opacity 0.45s ease;
}
</style>

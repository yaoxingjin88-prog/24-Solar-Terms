import { onMounted, onUnmounted, watch, type Ref } from 'vue'
import type { SandboxMode } from '@/types'

interface SandboxParticle {
  x: number
  y: number
  speed: number
  size: number
}

export function useSandboxCanvas(
  canvasRef: Ref<HTMLCanvasElement | null>,
  viewportRef: Ref<HTMLElement | null>,
  isLightMode: Ref<boolean>,
  activeSandboxMode: Ref<SandboxMode>,
) {
  let ctx: CanvasRenderingContext2D | null = null
  let animId = 0
  let particles: SandboxParticle[] = []
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, isDown: false }

  // 鼠标拖尾：移动时沿轨迹留下随生命衰减的墨点，4 个模式通用
  interface TrailPoint { x: number; y: number; life: number }
  let trail: TrailPoint[] = []
  const TRAIL_MAX = 40
  let lastTrailX = 0
  let lastTrailY = 0

  /** 读取当前季节主题色（--active-color），拖尾与其同色系 */
  function activeColor(): string {
    const c = getComputedStyle(document.documentElement).getPropertyValue('--active-color').trim()
    return c || (isLightMode.value ? '#2e7d32' : '#85e3b3')
  }
  let trailColor = '#85e3b3'

  function resize() {
    const canvas = canvasRef.value
    const parent = viewportRef.value
    if (!canvas || !parent) return
    const rect = parent.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height
  }

  function rebuildParticles() {
    const canvas = canvasRef.value
    if (!canvas) return
    const density = activeSandboxMode.value === 'qingming' ? 80 : 35
    const w = canvas.width || 800
    const h = canvas.height || 600
    particles = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      speed: 2 + Math.random() * 3.5,
      size: 1.5 + Math.random() * 4.5,
    }))
  }

  function draw() {
    cancelAnimationFrame(animId)
    const canvas = canvasRef.value
    if (!canvas || !ctx) return
    const c = ctx

    c.fillStyle = isLightMode.value ? 'rgba(250, 249, 246, 0.2)' : 'rgba(10, 15, 26, 0.2)'
    c.fillRect(0, 0, canvas.width, canvas.height)

    mouse.x += (mouse.targetX - mouse.x) * 0.15
    mouse.y += (mouse.targetY - mouse.y) * 0.15

    if (particles.length === 0) rebuildParticles()

    const qingmingStroke = isLightMode.value ? 'rgba(46, 125, 50, 0.6)' : 'rgba(133, 227, 179, 0.5)'
    const qingmingRipple = isLightMode.value ? 'rgba(46, 125, 50, 0.4)' : 'rgba(133, 227, 179, 0.8)'
    const xiazhiFill = isLightMode.value ? 'rgba(0, 96, 100, 0.6)' : 'rgba(63, 178, 193, 0.5)'
    const qiufenStroke = isLightMode.value ? 'rgba(216, 67, 21, 0.6)' : 'rgba(243, 156, 18, 0.6)'
    const daxueFill = isLightMode.value ? 'rgba(55, 71, 79, 0.6)' : 'rgba(255, 255, 255, 0.9)'
    const mode = activeSandboxMode.value

    if (mode === 'qingming') {
      c.strokeStyle = qingmingStroke
      c.lineWidth = 1.5
      particles.forEach(p => {
        const wind = (mouse.x - canvas.width / 2) * 0.05
        p.y += p.speed
        p.x += wind * 0.1
        c.beginPath()
        c.moveTo(p.x, p.y)
        c.lineTo(p.x + wind * 0.1, p.y + 12)
        c.stroke()
        if (p.y > canvas.height - 20) {
          c.beginPath()
          c.arc(p.x, canvas.height - 10, 3, 0, Math.PI, true)
          c.strokeStyle = isLightMode.value ? 'rgba(46, 125, 50, 0.1)' : 'rgba(133, 227, 179, 0.2)'
          c.stroke()
          c.strokeStyle = qingmingStroke
          p.y = 0
          p.x = Math.random() * canvas.width
        }
      })
      if (mouse.isDown) {
        c.beginPath()
        c.arc(mouse.x, mouse.y, (Date.now() % 1000) * 0.15, 0, Math.PI * 2)
        c.strokeStyle = qingmingRipple
        c.lineWidth = 2
        c.stroke()
      }
    } else if (mode === 'xiazhi') {
      particles.forEach(p => {
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200 && dist > 0) {
          p.x += (dx / dist) * 2 + (Math.random() - 0.5) * 4
          p.y += (dy / dist) * 2 + (Math.random() - 0.5) * 4
        } else {
          p.x += (Math.random() - 0.5) * 3
          p.y += (Math.random() - 0.5) * 3
        }
        c.beginPath()
        c.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        c.fillStyle = xiazhiFill
        c.shadowBlur = 15
        c.shadowColor = isLightMode.value ? 'rgba(0, 96, 100, 0.4)' : 'rgba(63, 178, 193, 0.9)'
        c.fill()
      })
      c.shadowBlur = 0
    } else if (mode === 'qiufen') {
      const colSpacing = canvas.width / 18
      c.strokeStyle = qiufenStroke
      c.lineWidth = 3.5
      for (let i = 0; i <= 18; i++) {
        const baseX = i * colSpacing
        const baseY = canvas.height
        const dx = mouse.x - baseX
        const dist = Math.abs(dx)
        let bend = Math.sin(Date.now() * 0.002 + i) * 10
        if (dist < 180) bend += (1 - dist / 180) * 80 * (dx > 0 ? -1 : 1)
        c.beginPath()
        c.moveTo(baseX, baseY)
        c.quadraticCurveTo(baseX, baseY - 120, baseX + bend, baseY - 220)
        c.stroke()
        c.beginPath()
        c.arc(baseX + bend, baseY - 220, 7, 0, Math.PI * 2)
        c.fillStyle = isLightMode.value ? '#d84315' : '#f39c12'
        c.fill()
      }
    } else if (mode === 'daxue') {
      particles.forEach(p => {
        p.y += p.speed
        p.x += Math.sin(p.y * 0.01) * 0.8
        // 鼠标互动：靠近时被"风"推开（横向偏移），按下时局部扬雪（上扬）
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 160 && dist > 0) {
          const force = (1 - dist / 160)
          p.x += (dx / dist) * force * 4
          if (mouse.isDown) p.y -= force * 6 // 扬雪
          else p.y += (dy / dist) * force * 1.5
        }
        c.beginPath()
        c.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        c.fillStyle = daxueFill
        c.shadowBlur = 8
        c.shadowColor = isLightMode.value ? 'transparent' : '#fff'
        c.fill()
        if (p.y > canvas.height || p.x < -20 || p.x > canvas.width + 20) {
          p.y = 0
          p.x = Math.random() * canvas.width
        }
      })
      c.shadowBlur = 0
    }

    // ---- 通用鼠标拖尾渲染（所有模式叠加） ----
    if (trail.length) {
      for (let i = trail.length - 1; i >= 0; i--) {
        const tp = trail[i]
        tp.life -= 0.025
        if (tp.life <= 0) {
          trail.splice(i, 1)
          continue
        }
        c.beginPath()
        c.arc(tp.x, tp.y, 2 + tp.life * 7, 0, Math.PI * 2)
        c.globalAlpha = tp.life * 0.5
        c.fillStyle = trailColor
        c.shadowBlur = 12
        c.shadowColor = trailColor
        c.fill()
      }
      c.globalAlpha = 1
      c.shadowBlur = 0
    }

    animId = requestAnimationFrame(draw)
  }

  let onMove: ((e: MouseEvent) => void) | null = null
  let onDown: (() => void) | null = null
  let onUp: (() => void) | null = null

  onMounted(() => {
    const canvas = canvasRef.value
    const viewport = viewportRef.value
    if (!canvas || !viewport) return

    ctx = canvas.getContext('2d')
    resize()
    rebuildParticles()
    trailColor = activeColor()
    draw()

    onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      mouse.targetX = mx
      mouse.targetY = my
      // 移动距离超过阈值时留下拖尾点（防止静止时堆积）
      const dx = mx - lastTrailX
      const dy = my - lastTrailY
      if (dx * dx + dy * dy > 100) {
        trail.push({ x: mx, y: my, life: 1 })
        if (trail.length > TRAIL_MAX) trail.shift()
        lastTrailX = mx
        lastTrailY = my
      }
    }
    onDown = () => { mouse.isDown = true }
    onUp = () => { mouse.isDown = false }

    viewport.addEventListener('mousemove', onMove)
    viewport.addEventListener('mousedown', onDown)
    viewport.addEventListener('mouseup', onUp)
    window.addEventListener('resize', resize)
  })

  onUnmounted(() => {
    cancelAnimationFrame(animId)
    const viewport = viewportRef.value
    if (viewport && onMove && onDown && onUp) {
      viewport.removeEventListener('mousemove', onMove)
      viewport.removeEventListener('mousedown', onDown)
      viewport.removeEventListener('mouseup', onUp)
    }
    window.removeEventListener('resize', resize)
  })

  watch([activeSandboxMode, isLightMode], () => {
    rebuildParticles()
    // 主题/季节变化后刷新拖尾色（--active-color 在切换后更新）
    trailColor = activeColor()
  })
}

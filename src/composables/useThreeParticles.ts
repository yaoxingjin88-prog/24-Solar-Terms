import { onMounted, onUnmounted, watch, type Ref } from 'vue'
import * as THREE from 'three'
import type { Season } from '@/types'

const PARTICLE_COUNT = 1200

export function useThreeParticles(
  canvasRef: Ref<HTMLCanvasElement | null>,
  isLightMode: Ref<boolean>,
  activeSeason: Ref<Season>,
  enabled?: Ref<boolean>,
) {
  let renderer: THREE.WebGLRenderer | null = null
  let scene: THREE.Scene
  let camera: THREE.PerspectiveCamera
  let particleSystem: THREE.Points
  let particlesGeo: THREE.BufferGeometry
  let animId = 0
  let velocities: { x: number; y: number; z: number }[] = []
  // 鼠标排斥产生的瞬时位移，每帧衰减回弹（与下落叠加，不破坏飘落）
  let pushX: Float32Array
  let pushY: Float32Array

  // 鼠标互动：屏幕坐标 → z=0 平面世界坐标，对粒子施加排斥力 + 弹性回弹
  const pointer = { x: 0, y: 0, active: false }
  const REPEL_RADIUS = 1.9 // 世界单位，鼠标影响半径
  const REPEL_RADIUS_SQ = REPEL_RADIUS * REPEL_RADIUS
  const REPEL_FORCE = 0.085 // 推开强度
  const SPRING_BACK = 0.012 // 横向偏移的回弹系数

  /** 把 clientX/clientY 换算到相机前 z=0 平面的世界坐标 */
  function updatePointerWorld(clientX: number, clientY: number) {
    if (!camera) return
    const ndcX = (clientX / window.innerWidth) * 2 - 1
    const ndcY = -(clientY / window.innerHeight) * 2 + 1
    // 相机在 z=5 看向 z=0，平面距离 = 5
    const dist = camera.position.z
    const vFov = (camera.fov * Math.PI) / 180
    const halfH = Math.tan(vFov / 2) * dist
    const halfW = halfH * camera.aspect
    pointer.x = ndcX * halfW
    pointer.y = ndcY * halfH
    pointer.active = true
  }

  function onPointerMove(e: PointerEvent) {
    updatePointerWorld(e.clientX, e.clientY)
  }

  function onPointerLeave() {
    pointer.active = false
  }

  function updateTheme(season: Season, light: boolean) {
    if (!particleSystem) return
    const mat = particleSystem.material as THREE.PointsMaterial

    const themes = light
      ? {
          spring: { color: 0x2e7d32, size: 0.06, opacity: 0.65, blending: THREE.NormalBlending },
          summer: { color: 0x006064, size: 0.07, opacity: 0.7, blending: THREE.NormalBlending },
          autumn: { color: 0xd84315, size: 0.06, opacity: 0.65, blending: THREE.NormalBlending },
          winter: { color: 0x37474f, size: 0.06, opacity: 0.6, blending: THREE.NormalBlending },
        }
      : {
          spring: { color: 0x85e3b3, size: 0.05, opacity: 0.8, blending: THREE.AdditiveBlending },
          summer: { color: 0x3fb2c1, size: 0.07, opacity: 0.9, blending: THREE.AdditiveBlending },
          autumn: { color: 0xf39c12, size: 0.06, opacity: 0.75, blending: THREE.AdditiveBlending },
          winter: { color: 0xffffff, size: 0.055, opacity: 0.95, blending: THREE.AdditiveBlending },
        }

    const t = themes[season]
    mat.color.setHex(t.color)
    mat.size = t.size
    mat.opacity = t.opacity
    mat.blending = t.blending
  }

  function animate() {
    // 开关关闭时停止推进与渲染，并清空画面
    if (enabled && !enabled.value) {
      animId = 0
      renderer?.clear()
      return
    }
    animId = requestAnimationFrame(animate)
    const positions = particlesGeo.attributes.position.array as Float32Array
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3
      // 基础下落 + 横向漂移
      positions[ix + 1] += velocities[i].y
      positions[ix] += velocities[i].x

      // 鼠标排斥：在影响半径内沿远离方向施加冲量
      if (pointer.active) {
        const dx = positions[ix] - pointer.x
        const dy = positions[ix + 1] - pointer.y
        const dSq = dx * dx + dy * dy
        if (dSq < REPEL_RADIUS_SQ && dSq > 0.0001) {
          const falloff = 1 - dSq / REPEL_RADIUS_SQ // 越近越强
          const inv = 1 / Math.sqrt(dSq)
          pushX[i] += dx * inv * REPEL_FORCE * falloff
          pushY[i] += dy * inv * REPEL_FORCE * falloff
        }
      }

      // 施加并弹性回弹瞬时位移
      positions[ix] += pushX[i]
      positions[ix + 1] += pushY[i]
      pushX[i] *= 1 - SPRING_BACK - 0.12
      pushY[i] *= 1 - SPRING_BACK - 0.12

      if (positions[ix + 1] < -6) {
        positions[ix + 1] = 6
        positions[ix] = (Math.random() - 0.5) * 12
        pushX[i] = 0
        pushY[i] = 0
      }
    }
    particlesGeo.attributes.position.needsUpdate = true
    renderer?.render(scene, camera)
  }

  function onResize() {
    if (!renderer || !camera) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    particlesGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    pushX = new Float32Array(PARTICLE_COUNT)
    pushY = new Float32Array(PARTICLE_COUNT)
    velocities = []

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
      velocities.push({
        x: (Math.random() - 0.5) * 0.015,
        y: -Math.random() * 0.025 - 0.015,
        z: (Math.random() - 0.5) * 0.005,
      })
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x85e3b3,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    })
    particleSystem = new THREE.Points(particlesGeo, material)
    scene.add(particleSystem)

    updateTheme(activeSeason.value, isLightMode.value)
    animate()
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
  })

  watch([activeSeason, isLightMode], ([season, light]) => {
    updateTheme(season, light)
  })

  if (enabled) {
    watch(enabled, (on) => {
      if (on && !animId) {
        animate() // 重新启动渲染循环
      }
    })
  }

  onUnmounted(() => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerleave', onPointerLeave)
    renderer?.dispose()
    particlesGeo?.dispose()
    ;(particleSystem?.material as THREE.Material)?.dispose()
  })

  function pulseRainEffect() {
    if (!particleSystem) return
    const mat = particleSystem.material as THREE.PointsMaterial
    const origSize = mat.size
    const origColor = mat.color.getHex()
    mat.size = 0.12
    mat.color.setHex(0x34d399)
    window.setTimeout(() => {
      mat.size = origSize
      mat.color.setHex(origColor)
    }, 5000)
  }

  return { pulseRainEffect }
}

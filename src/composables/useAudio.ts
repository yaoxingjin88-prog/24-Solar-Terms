import { onUnmounted } from 'vue'
import type { Ref } from 'vue'
import type { Season } from '@/types'

let audioContext: AudioContext | null = null
let noiseFilter: BiquadFilterNode | null = null
let rainOscillator: OscillatorNode | null = null
let modInterval = 0

export function useAmbientAudio(
  activeSeason: Ref<Season>,
  audioPlaying: Ref<boolean>,
  showAlert: (title: string, message: string, emoji?: string) => void,
) {
  function toggleAudio() {
    if (!audioPlaying.value) {
      if (!audioContext) {
        audioContext = new AudioContext()
        const bufferSize = 2 * audioContext.sampleRate
        const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
        const output = noiseBuffer.getChannelData(0)
        for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1

        const noiseSource = audioContext.createBufferSource()
        noiseSource.buffer = noiseBuffer
        noiseSource.loop = true

        noiseFilter = audioContext.createBiquadFilter()
        noiseFilter.type = 'bandpass'
        noiseFilter.frequency.setValueAtTime(400, audioContext.currentTime)
        noiseFilter.Q.setValueAtTime(3, audioContext.currentTime)

        const noiseGain = audioContext.createGain()
        noiseGain.gain.setValueAtTime(0.015, audioContext.currentTime)
        noiseSource.connect(noiseFilter)
        noiseFilter.connect(noiseGain)
        noiseGain.connect(audioContext.destination)
        noiseSource.start()

        rainOscillator = audioContext.createOscillator()
        rainOscillator.type = 'sine'
        rainOscillator.frequency.setValueAtTime(110, audioContext.currentTime)
        const oscGain = audioContext.createGain()
        oscGain.gain.setValueAtTime(0.08, audioContext.currentTime)
        rainOscillator.connect(oscGain)
        oscGain.connect(audioContext.destination)
        rainOscillator.start()

        modInterval = window.setInterval(() => {
          if (!audioPlaying.value || !audioContext || !rainOscillator || !noiseFilter) return
          const baseFreq = activeSeason.value === 'spring' ? 110
            : activeSeason.value === 'summer' ? 130
            : activeSeason.value === 'autumn' ? 98 : 82
          const modulation = Math.sin(Date.now() / 2500) * 1.5
          rainOscillator.frequency.exponentialRampToValueAtTime(baseFreq + modulation, audioContext.currentTime + 0.1)
          noiseFilter.frequency.setValueAtTime(350 + Math.sin(Date.now() / 4000) * 150, audioContext.currentTime)
        }, 150)
      } else {
        void audioContext.resume()
      }
      audioPlaying.value = true
      showAlert('音理和鸣 · 已激活', '使用物理仿真声学（Procedural Audio）在本地实时合成四季天籁、风声、节令共鸣音。', '🎵')
    } else {
      void audioContext?.suspend()
      audioPlaying.value = false
    }
  }

  onUnmounted(() => {
    clearInterval(modInterval)
  })

  return { toggleAudio }
}

/** 一次性交互音效：复用环境音的 AudioContext，仅在用户已开启音频时发声 */
export type CueType = 'snap' | 'season' | 'tap'

export function playCue(type: CueType) {
  // 未创建或已挂起（用户未开音）则静默，避免自动播放被浏览器拦截、不打扰静音用户
  if (!audioContext || audioContext.state !== 'running') return
  const now = audioContext.currentTime

  // 每种音效：一段短促 envelope 的正弦/三角音
  const tones: Record<CueType, { freq: number[]; type: OscillatorType; dur: number; gain: number }> = {
    snap: { freq: [880, 1320], type: 'triangle', dur: 0.12, gain: 0.06 }, // 清脆竹声，吸附
    season: { freq: [392, 587], type: 'sine', dur: 0.34, gain: 0.05 },    // 柔和上行二音，切季
    tap: { freq: [660], type: 'sine', dur: 0.06, gain: 0.035 },           // 极短点击
  }
  const cue = tones[type]
  const out = audioContext.createGain()
  out.gain.setValueAtTime(0.0001, now)
  out.gain.exponentialRampToValueAtTime(cue.gain, now + 0.008)
  out.gain.exponentialRampToValueAtTime(0.0001, now + cue.dur)
  out.connect(audioContext.destination)

  cue.freq.forEach((f, i) => {
    const osc = audioContext!.createOscillator()
    osc.type = cue.type
    // 多音时依次微延迟，形成上行/叠音
    const start = now + i * (cue.dur * 0.4)
    osc.frequency.setValueAtTime(f, start)
    osc.connect(out)
    osc.start(start)
    osc.stop(now + cue.dur + 0.02)
  })
}

/** 触觉振动守卫：仅在支持的设备（多为移动端）触发 */
export function vibrate(pattern: number | number[]) {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern)
    } catch {
      /* 某些浏览器在无用户手势时会抛错，忽略 */
    }
  }
}

export function speakPoetry(
  text: string,
  showAlert: (title: string, message: string, emoji?: string) => void,
) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.pitch = 0.9
    window.speechSynthesis.speak(utterance)
    showAlert('经典唱诵', `正在为您物理唱诵诗篇：\n"${text}"`, '🔊')
  } else {
    showAlert('开通失败', '当前浏览器暂时缺失 Web Speech TTS 语音模块。', '❌')
  }
}

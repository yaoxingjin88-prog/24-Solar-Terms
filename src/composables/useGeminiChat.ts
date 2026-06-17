import { ref } from 'vue'
import type { ChatMessage } from '@/types'

const SYSTEM_INSTRUCTION =
  '你是中国二十四节气天时的瑞兽使者“青鸟”。请始终用极高贵典雅、古意悠然的修辞，言简意赅地解答旅人有关节气气象、物候变化的问题。控制在50-80字之内。'

export function useGeminiChat() {
  const messages = ref<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: '旅人你好。我是岁时自然的守护灵“青鸟”。您可以询问我任何有关 24节气的起源、岁时习俗或时令之学。',
    },
  ])
  const inputText = ref('')
  const chatOpen = ref(false)
  const sending = ref(false)

  async function fetchGemini(userQuery: string): Promise<string> {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY ?? ''
    if (!apiKey) throw new Error('Missing API key')

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      }),
    })

    if (!response.ok) throw new Error(`API Status: ${response.status}`)
    const data = await response.json()
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '青鸟无言，落叶无声。'
  }

  async function sendMessage(text?: string) {
    const userText = (text ?? inputText.value).trim()
    if (!userText || sending.value) return

    messages.value.push({ id: `u-${Date.now()}`, role: 'user', text: userText })
    inputText.value = ''
    sending.value = true

    const loadingId = `l-${Date.now()}`
    messages.value.push({ id: loadingId, role: 'assistant-loading', text: '正推演周天星象...' })

    try {
      const reply = await fetchWithRetry(userText)
      messages.value = messages.value.filter(m => m.id !== loadingId)
      messages.value.push({ id: `a-${Date.now()}`, role: 'assistant', text: reply })
    } catch {
      messages.value = messages.value.filter(m => m.id !== loadingId)
      messages.value.push({
        id: `e-${Date.now()}`,
        role: 'assistant-error',
        text: '天书混沌，青鸟迷失于天道气流，请少顷再唤青鸟。',
      })
    } finally {
      sending.value = false
    }
  }

  async function fetchWithRetry(userQuery: string, retryCount = 0): Promise<string> {
    try {
      return await fetchGemini(userQuery)
    } catch (err) {
      if (retryCount < 5) {
        await new Promise(r => setTimeout(r, Math.pow(2, retryCount) * 1000))
        return fetchWithRetry(userQuery, retryCount + 1)
      }
      throw err
    }
  }

  function askQuickQuestion(q: string) {
    void sendMessage(q)
  }

  return { messages, inputText, chatOpen, sendMessage, askQuickQuestion }
}

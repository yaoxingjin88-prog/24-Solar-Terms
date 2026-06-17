<script setup lang="ts">
import { useGeminiChat } from '@/composables/useGeminiChat'

const { messages, inputText, chatOpen, sendMessage, askQuickQuestion } = useGeminiChat()

function toggleChat(open: boolean) {
  chatOpen.value = open
}

function onEnter(e: KeyboardEvent) {
  if (e.key === 'Enter') void sendMessage()
}
</script>

<template>
  <div class="fixed bottom-6 right-6 z-40 cursor-pointer flex flex-col items-center" @click="toggleChat(true)">
    <div class="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
    <div class="w-16 h-16 rounded-full hologram-panel flex items-center justify-center border-2 border-emerald-500 shadow-xl relative z-10 hover:scale-110 transition-transform">
      <svg class="w-10 h-10 animate-bounce" viewBox="0 0 64 64" fill="none">
        <path d="M12 40C12 40 20 44 28 42C36 40 44 32 48 24C48 24 54 26 58 20C58 20 48 18 42 22C36 26 28 34 24 38C20 42 12 40 12 40Z" fill="#34d399" />
        <path d="M28 42C28 42 32 46 36 44C40 42 44 32 44 32C44 32 38 34 32 38C26 42 28 42 28 42Z" fill="#10b981" />
        <circle cx="48" cy="22" r="2" fill="#065f46" />
      </svg>
    </div>
    <span class="mt-2 text-[9px] tracking-wider font-serif px-2.5 py-1 rounded-full bg-stone-900 text-emerald-400 shadow-sm border border-emerald-500/20">青鸟灵境</span>
  </div>

  <Transition name="chat">
    <div
      v-if="chatOpen"
      class="fixed bottom-6 right-6 w-[360px] sm:w-[420px] h-[550px] z-50 rounded-3xl hologram-panel border border-theme shadow-2xl overflow-hidden flex flex-col"
    >
      <div class="p-4 bg-stone-900 text-white flex justify-between items-center border-b border-white/10">
        <div class="flex items-center space-x-3">
          <span class="text-2xl">🕊️</span>
          <div>
            <h4 class="font-bold text-xs tracking-widest font-serif text-emerald-400">青鸟灵境 · 智能助手</h4>
            <p class="text-[9px] text-stone-500 animate-pulse">Gemini 2.5 Flash 驱动</p>
          </div>
        </div>
        <button class="text-stone-400 hover:text-white transition-colors" @click.stop="toggleChat(false)">
          <i class="fas fa-times text-md" />
        </button>
      </div>

      <div class="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar bg-theme-chat">
        <div v-for="msg in messages" :key="msg.id" :class="msg.role === 'user' ? 'flex items-start justify-end space-x-2' : 'flex items-start space-x-2'">
          <template v-if="msg.role === 'user'">
            <div class="bg-emerald-600/20 text-emerald-500 border border-theme p-2.5 rounded-2xl max-w-[85%] text-xs font-serif leading-relaxed">{{ msg.text }}</div>
            <div class="w-8 h-8 rounded-full bg-emerald-950 border border-theme text-emerald-500 flex items-center justify-center text-[10px]">我</div>
          </template>
          <template v-else>
            <div class="w-8 h-8 rounded-full bg-emerald-950/50 border border-theme flex items-center justify-center text-sm shadow-sm">🕊️</div>
            <div
              class="bg-theme-box border p-3 rounded-2xl max-w-[80%] text-xs font-serif leading-relaxed"
              :class="[
                msg.role === 'assistant-error' ? 'border-rose-500/30 text-rose-500' : 'border-theme text-theme-body',
                msg.role === 'assistant-loading' ? 'animate-pulse' : '',
              ]"
            >
              {{ msg.text }}
              <div v-if="msg.id === 'welcome'" class="mt-2 grid grid-cols-1 gap-1.5">
                <button class="text-left text-[10px] text-emerald-400 hover:underline" @click="askQuickQuestion('为什么惊蛰会打雷？')">1. “为什么惊蛰会打雷？”</button>
                <button class="text-left text-[10px] text-emerald-400 hover:underline" @click="askQuickQuestion('冬至为什么吃饺子？')">2. “冬至为什么吃饺子？”</button>
                <button class="text-left text-[10px] text-emerald-400 hover:underline" @click="askQuickQuestion('立春有哪些习俗？')">3. “立春有哪些习俗？”</button>
              </div>
            </div>
          </template>
        </div>
      </div>

      <div class="p-4 border-t border-theme bg-theme-box flex items-center space-x-2">
        <input
          v-model="inputText"
          type="text"
          placeholder="向青鸟提问节气文化..."
          class="flex-1 text-xs px-3 py-2.5 rounded-xl border border-theme bg-theme-box text-theme-body outline-none focus:border-emerald-500 font-serif"
          @keydown="onEnter"
        >
        <button class="w-10 h-10 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-theme rounded-xl flex items-center justify-center transition-colors shadow-sm" @click="sendMessage()">
          <i class="fas fa-paper-plane text-xs" />
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.chat-enter-active, .chat-leave-active { transition: all 0.3s ease; }
.chat-enter-from, .chat-leave-to { opacity: 0; transform: scale(0.95); }
</style>

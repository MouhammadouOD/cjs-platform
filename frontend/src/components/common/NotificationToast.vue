<script setup lang="ts">
import { useNotificationStore } from '@/stores/notification.store'

const store = useNotificationStore()

const typeClasses: Record<string, string> = {
  success: 'bg-green-50 border-green-400 text-green-800',
  error:   'bg-red-50 border-red-400 text-red-800',
  warning: 'bg-yellow-50 border-yellow-400 text-yellow-800',
  info:    'bg-blue-50 border-blue-400 text-blue-800',
}

const iconMap: Record<string, string> = {
  success: '✓',
  error:   '✕',
  warning: '⚠',
  info:    'ℹ',
}
</script>

<template>
  <div
    aria-live="polite"
    class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full"
  >
    <TransitionGroup name="toast" tag="div" class="flex flex-col gap-2">
      <div
        v-for="n in store.notifications"
        :key="n.id"
        :class="['flex items-start gap-3 p-4 rounded-lg border shadow-lg', typeClasses[n.type]]"
        role="alert"
      >
        <span class="font-bold text-lg leading-none mt-0.5">{{ iconMap[n.type] }}</span>
        <p class="flex-1 text-sm font-medium">{{ n.message }}</p>
        <button
          class="ml-auto text-current opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Fermer"
          @click="store.remove(n.id)"
        >
          ✕
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from { opacity: 0; transform: translateX(100%); }
.toast-leave-to   { opacity: 0; transform: translateX(100%); }
</style>

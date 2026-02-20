<template>
  <Transition name="slide-down">
    <div
      v-if="visible"
      :class="['flex items-start gap-3 p-4 rounded-lg', typeClasses]"
      role="alert"
    >
      <!-- Icon -->
      <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          :d="iconPath"
        />
      </svg>

      <div class="flex-1 text-sm font-medium">
        <slot />
      </div>

      <!-- Dismiss button -->
      <button
        v-if="dismissible"
        class="flex-shrink-0 p-1 rounded opacity-60 hover:opacity-100 transition-opacity"
        @click="dismiss"
        aria-label="Fermer"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const props = withDefaults(defineProps<{
  type?: 'success' | 'error' | 'warning' | 'info'
  dismissible?: boolean
  autoDismiss?: number
}>(), {
  type: 'info',
  dismissible: true,
})

const emit = defineEmits<{ dismiss: [] }>()
const visible = ref(true)

const typeClasses = computed(() => ({
  success: 'bg-green-50 text-green-800 border border-green-200',
  error:   'bg-red-50 text-cjs-rouge-dark border border-red-200',
  warning: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
  info:    'bg-blue-50 text-blue-800 border border-blue-200',
}[props.type]))

const iconPath = computed(() => ({
  success: 'M5 13l4 4L19 7',
  error:   'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  warning: 'M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
  info:    'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
}[props.type]))

function dismiss() {
  visible.value = false
  emit('dismiss')
}

onMounted(() => {
  if (props.autoDismiss) {
    setTimeout(dismiss, props.autoDismiss)
  }
})
</script>

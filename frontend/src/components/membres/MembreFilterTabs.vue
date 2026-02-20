<template>
  <div class="flex items-center gap-1 p-1 bg-gray-100 rounded-xl w-fit self-end">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      @click="$emit('update:modelValue', tab.value)"
      class="px-4 py-2 text-sm font-bold rounded-lg transition-all duration-200"
      :class="[
        modelValue === tab.value
          ? 'bg-white text-cjs-vert shadow-sm'
          : 'text-gray-500 hover:text-gray-700'
      ]"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { MembreFilter } from '@/types/membre.types'

defineProps<{
  modelValue: MembreFilter
}>()

defineEmits<{
  (e: 'update:modelValue', value: MembreFilter): void
}>()

const tabs: { label: string; value: MembreFilter }[] = [
  { label: 'Tous', value: 'all' },
  { label: 'Actifs', value: 'actif' },
  { label: 'Inactifs', value: 'inactif' },
]
</script>

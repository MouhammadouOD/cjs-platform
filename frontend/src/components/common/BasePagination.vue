<template>
  <div v-if="lastPage > 1" class="flex items-center justify-between">
    <p class="text-sm text-gray-600">
      Page <span class="font-medium">{{ currentPage }}</span> sur
      <span class="font-medium">{{ lastPage }}</span>
      — <span class="font-medium">{{ total }}</span> résultats
    </p>
    <div class="flex items-center gap-1">
      <!-- Prev -->
      <button
        :disabled="currentPage <= 1"
        class="btn btn-sm btn-ghost"
        @click="emit('page', currentPage - 1)"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <!-- Page numbers -->
      <button
        v-for="page in visiblePages"
        :key="page"
        :class="['btn btn-sm', page === currentPage ? 'btn-primary' : 'btn-ghost']"
        @click="typeof page === 'number' && emit('page', page)"
      >
        {{ page }}
      </button>

      <!-- Next -->
      <button
        :disabled="currentPage >= lastPage"
        class="btn btn-sm btn-ghost"
        @click="emit('page', currentPage + 1)"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  lastPage: number
  total: number
}>()

const emit = defineEmits<{ page: [page: number] }>()

const visiblePages = computed(() => {
  const delta = 2
  const pages: (number | '...')[] = []
  const range = { start: Math.max(2, props.currentPage - delta), end: Math.min(props.lastPage - 1, props.currentPage + delta) }

  pages.push(1)
  if (range.start > 2) pages.push('...')
  for (let i = range.start; i <= range.end; i++) pages.push(i)
  if (range.end < props.lastPage - 1) pages.push('...')
  if (props.lastPage > 1) pages.push(props.lastPage)

  return pages
})
</script>

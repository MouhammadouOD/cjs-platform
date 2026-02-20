<template>
  <div class="relative">
    <BaseInput
      v-model="internalSearch"
      placeholder="Rechercher par nom, email, ville..."
      class="max-w-md shadow-sm border-none bg-white rounded-xl"
    >
      <template #prefix>
        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </template>
    </BaseInput>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import BaseInput from '@/components/common/BaseInput.vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'search'): void
}>()

const internalSearch = ref(props.modelValue)

const debouncedSearch = useDebounceFn(() => {
  emit('update:modelValue', internalSearch.value)
  emit('search')
}, 300)

watch(internalSearch, () => {
  debouncedSearch()
})

watch(() => props.modelValue, (newVal) => {
  if (newVal !== internalSearch.value) {
    internalSearch.value = newVal
  }
})
</script>

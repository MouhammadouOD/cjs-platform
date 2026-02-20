<template>
  <div class="card p-6">
    <!-- Loading skeleton -->
    <template v-if="loading">
      <div class="skeleton h-4 w-1/3 mb-3" />
      <div class="skeleton h-8 w-2/3 mb-2" />
      <div class="skeleton h-3 w-full" />
    </template>

    <template v-else>
      <!-- Icon + Title header -->
      <div v-if="title || icon" class="flex items-center gap-3 mb-4">
        <div v-if="icon" class="flex-shrink-0 p-3 rounded-xl" :class="iconBgClass">
          <component :is="icon" class="w-6 h-6" :class="iconColorClass" />
        </div>
        <div>
          <p v-if="subtitle" class="text-sm text-gray-500">{{ subtitle }}</p>
          <h3 v-if="title" class="font-semibold text-gray-900">{{ title }}</h3>
        </div>
      </div>
      <slot />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  subtitle?: string
  icon?: Component
  iconColor?: 'vert' | 'jaune' | 'rouge' | 'gray'
  loading?: boolean
}>(), {
  iconColor: 'vert',
  loading: false,
})

const iconBgClass = computed(() => ({
  vert:  'bg-cjs-vert-light',
  jaune: 'bg-cjs-jaune-light',
  rouge: 'bg-cjs-rouge-light',
  gray:  'bg-gray-100',
}[props.iconColor]))

const iconColorClass = computed(() => ({
  vert:  'text-cjs-vert',
  jaune: 'text-cjs-jaune-dark',
  rouge: 'text-cjs-rouge',
  gray:  'text-gray-500',
}[props.iconColor]))
</script>

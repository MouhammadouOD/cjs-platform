<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <BaseCard 
      v-for="stat in items" 
      :key="stat.label" 
      class="p-6 transition-transform hover:scale-[1.02] border-none shadow-sm"
    >
      <div class="flex items-center gap-4">
        <div 
          class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          :class="stat.bgClass"
        >
          <component :is="stat.icon" class="w-6 h-6" :class="stat.iconClass" />
        </div>
        <div class="min-w-0">
          <p class="text-sm font-medium text-gray-500 truncate">{{ stat.label }}</p>
          <p v-if="loading" class="mt-1 h-7 w-16 bg-gray-100 rounded animate-pulse"></p>
          <p v-else class="text-2xl font-extrabold text-gray-900">{{ stat.value }}</p>
        </div>
      </div>
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import type { DashboardStats } from '@/types/api.types'

const props = defineProps<{
  stats: DashboardStats | null
  loading: boolean
}>()

const items = computed(() => [
  {
    label: 'Total Membres',
    value: props.stats?.total_membres ?? 0,
    bgClass: 'bg-cjs-vert/10',
    iconClass: 'text-cjs-vert',
    icon: { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>` }
  },
  {
    label: 'Membres Actifs',
    value: props.stats?.membres_actifs ?? 0,
    bgClass: 'bg-green-100',
    iconClass: 'text-green-600',
    icon: { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>` }
  },
  {
    label: 'Membres Inactifs',
    value: props.stats?.membres_inactifs ?? 0,
    bgClass: 'bg-red-100',
    iconClass: 'text-red-600',
    icon: { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>` }
  },
  {
    label: 'Nouveaux ce mois',
    value: props.stats?.nouveaux_ce_mois ?? 0,
    bgClass: 'bg-cjs-jaune/20',
    iconClass: 'text-cjs-jaune',
    icon: { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>` }
  }
])
</script>

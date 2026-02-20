<template>
  <AppLayout>
    <div class="mb-8">
      <h1 class="text-2xl font-extrabold text-gray-900">
        Bonjour, {{ authStore.user?.prenom }} 👋
      </h1>
      <p class="text-gray-500 mt-1">
        Voici un aperçu de l'activité du Consortium aujourd'hui, {{ currentDate }}.
      </p>
    </div>

    <!-- Stats Cards -->
    <StatsCards :stats="stats" :loading="loading" />

    <div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Recent activity placeholder -->
      <BaseCard class="p-8 border-none shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-900">Activité Récente</h2>
          <RouterLink to="/membres" class="text-sm font-semibold text-cjs-vert hover:underline">
            Voir tout
          </RouterLink>
        </div>
        <div class="space-y-6">
          <div v-for="i in 3" :key="i" class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
               <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-bold text-gray-900 truncate">Nouveau membre inscrit</p>
              <p class="text-xs text-gray-500">Il y a 2 heures</p>
            </div>
          </div>
        </div>
      </BaseCard>

      <!-- Distribution placeholder -->
      <BaseCard class="p-8 border-none shadow-sm">
        <h2 class="text-lg font-bold text-gray-900 mb-6">Répartition par Ville</h2>
        <div class="space-y-4">
           <div v-for="(v, idx) in ['Dakar', 'Saint-Louis', 'Thies']" :key="v" class="space-y-1">
              <div class="flex items-center justify-between text-sm font-medium">
                <span>{{ v }}</span>
                <span>{{ 45 - idx * 10 }}%</span>
              </div>
              <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  class="h-full bg-cjs-vert rounded-full" 
                  :style="{ width: (45 - idx * 10) + '%' }"
                ></div>
              </div>
           </div>
        </div>
      </BaseCard>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import StatsCards from '@/components/dashboard/StatsCards.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import { useAuthStore } from '@/stores/auth.store'
import { dashboardService } from '@/services/dashboard.service'
import type { DashboardStats } from '@/types/api.types'

const authStore = useAuthStore()
const stats = ref<DashboardStats | null>(null)
const loading = ref(true)

const currentDate = new Intl.DateTimeFormat('fr-FR', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
}).format(new Date())

onMounted(async () => {
  try {
    const response = await dashboardService.getStats()
    stats.value = response.data
  } catch (error) {
    console.error('Failed to fetch dashboard stats:', error)
  } finally {
    loading.value = false
  }
})
</script>
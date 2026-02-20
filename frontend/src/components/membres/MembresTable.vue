<template>
  <div class="overflow-x-auto">
    <BaseTable :columns="columns" :rows="membres" :loading="loading">
      <!-- Loading Skeleton handled by BaseTable, but we can override if needed. 
           Wait, BaseTable has its own loading template. 
           Actually, MembresTable had a custom skeleton template. 
           Let's check BaseTable for skeleton slot. -->
      
      <!-- Row custom slots -->
      <template #nom="{ row }">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-cjs-vert/10 flex items-center justify-center text-cjs-vert font-bold text-xs shrink-0">
             {{ row.prenom[0] }}{{ row.nom[0] }}
          </div>
          <div class="min-w-0">
            <p class="font-bold text-gray-900 truncate">{{ row.prenom }} {{ row.nom }}</p>
            <p class="text-xs text-gray-500 truncate">{{ row.email }}</p>
          </div>
        </div>
      </template>

      <template #ville="{ row }">
        <span class="text-gray-600 font-medium">{{ row.ville || 'Non renseignée' }}</span>
      </template>

      <template #competences="{ row }">
        <div class="flex flex-wrap gap-1">
          <span 
            v-for="c in row.competences.slice(0, 2)" :key="c"
            class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase tracking-wider"
          >
            {{ c }}
          </span>
          <span v-if="row.competences.length > 2" class="text-[10px] text-gray-400 font-bold self-center">
            +{{ row.competences.length - 2 }}
          </span>
          <span v-if="row.competences.length === 0" class="text-xs text-gray-400 italic">N/A</span>
        </div>
      </template>

      <template #statut="{ row }">
        <span 
          data-testid="statut-badge"
          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border"
          :class="[
            row.statut === 'actif' 
              ? 'bg-green-50 text-green-700 border-green-100' 
              : 'bg-red-50 text-red-700 border-red-100'
          ]"
        >
          <span class="w-1.5 h-1.5 rounded-full mr-1.5" :class="row.statut === 'actif' ? 'bg-green-500' : 'bg-red-500'"></span>
          {{ row.statut === 'actif' ? 'Actif' : 'Inactif' }}
        </span>
      </template>

      <template #actions="{ row }">
        <div class="flex items-center gap-2">
          <button 
            data-testid="edit-btn"
            @click="$emit('edit', row)"
            class="p-2 text-gray-400 hover:text-cjs-vert hover:bg-cjs-vert/5 rounded-lg transition-colors"
            title="Modifier"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
          <button 
            v-if="isAdmin"
            data-testid="delete-btn"
            @click="$emit('delete', row.id)"
            class="p-2 text-gray-400 hover:text-cjs-rouge hover:bg-red-50 rounded-lg transition-colors"
            title="Supprimer"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </template>
    </BaseTable>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth.store'
import BaseTable from '@/components/common/BaseTable.vue'
import type { Membre } from '@/types/membre.types'

const props = defineProps<{
  membres: Membre[]
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'edit', membre: Membre): void
  (e: 'delete', id: number): void
}>()

const authStore = useAuthStore()
const isAdmin = authStore.user?.role === 'admin'

const columns = [
  { key: 'nom', label: 'Membre' },
  { key: 'ville', label: 'Ville' },
  { key: 'telephone', label: 'Téléphone' },
  { key: 'competences', label: 'Compétences' },
  { key: 'statut', label: 'Statut' },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]
</script>

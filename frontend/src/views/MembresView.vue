<template>
  <AppLayout>
    <div class="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-gray-900">Gestion des Membres</h1>
        <p class="text-gray-500 mt-1">Gérez, filtrez et suivez tous les membres du Consortium.</p>
      </div>
      <BaseButton v-if="isAdmin" variant="primary" class="font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-cjs-vert/20" @click="openCreateModal">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        Ajouter un membre
      </BaseButton>
    </div>

    <!-- Filters & Search -->
    <div class="mb-8 flex flex-col md:flex-row gap-4 justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
       <MembreSearchBar v-model="membresStore.search" @search="onSearch" class="w-full md:max-w-md" />
       <MembreFilterTabs v-model="membresStore.filter" @update:model-value="onFilterChange" />
    </div>

    <!-- Membres Table -->
    <BaseCard class="p-0 overflow-hidden border-none shadow-sm bg-white rounded-2xl">
      <MembresTable 
        :membres="membresStore.membres" 
        :loading="membresStore.loading"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
      
      <!-- Pagination -->
      <div v-if="membresStore.meta.last_page > 1" class="px-6 py-4 bg-gray-50 border-t border-gray-100">
         <BasePagination 
           :current-page="membresStore.meta.current_page"
           :last-page="membresStore.meta.last_page"
           :total="membresStore.meta.total"
           @page="onPageChange"
         />
      </div>
      
      <!-- Empty State -->
      <div v-if="!membresStore.loading && membresStore.membres.length === 0" class="py-20 text-center">
         <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
         </div>
         <p class="text-gray-500 font-medium">Aucun membre trouvé.</p>
         <button @click="resetFilters" class="mt-2 text-cjs-vert font-bold hover:underline">Réinitialiser les filtres</button>
      </div>
    </BaseCard>

    <!-- Modal Form -->
    <BaseModal 
      :show="showModal" 
      :title="modalTitle" 
      @close="showModal = false"
      max-width="2xl"
    >
       <MembreForm 
         :membre="selectedMembre"
         :loading="membresStore.submitting"
         @submit="handleSubmit"
         @cancel="showModal = false"
       />
    </BaseModal>

    <!-- Confirm Delete Modal -->
    <BaseModal 
      :show="showDeleteModal" 
      title="Confirmer la suppression" 
      @close="showDeleteModal = false"
      max-width="sm"
    >
       <div class="text-center">
          <div class="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <p class="text-gray-600 mb-8 leading-relaxed">
            Êtes-vous sûr de vouloir supprimer ce membre ? Cette action est irréversible.
          </p>
          <div class="flex items-center gap-3">
             <BaseButton variant="ghost" class="flex-1" @click="showDeleteModal = false">Annuler</BaseButton>
             <BaseButton variant="primary" class="flex-1 bg-red-600 hover:bg-red-700" @click="doDelete" :loading="isDeleting">Supprimer</BaseButton>
          </div>
       </div>
    </BaseModal>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseModal from '@/components/common/BaseModal.vue'
import BasePagination from '@/components/common/BasePagination.vue'
import MembresTable from '@/components/membres/MembresTable.vue'
import MembreSearchBar from '@/components/membres/MembreSearchBar.vue'
import MembreFilterTabs from '@/components/membres/MembreFilterTabs.vue'
import MembreForm from '@/components/membres/MembreForm.vue'
import { useMembresStore } from '@/stores/membres.store'
import { useAuthStore } from '@/stores/auth.store'
import type { Membre, MembreFormPayload } from '@/types/membre.types'

const membresStore = useMembresStore()
const authStore = useAuthStore()
const isAdmin = authStore.user?.role === 'admin'

const showModal = ref(false)
const showDeleteModal = ref(false)
const selectedMembre = ref<Membre | null>(null)
const memberToDeleteId = ref<number | null>(null)
const isDeleting = ref(false)

const modalTitle = computed(() => selectedMembre.value ? 'Modifier le membre' : 'Ajouter un membre')

onMounted(() => {
  membresStore.fetchMembres()
})

function onSearch() {
  membresStore.fetchMembres(1)
}

function onFilterChange() {
  membresStore.fetchMembres(1)
}

function onPageChange(page: number) {
  membresStore.fetchMembres(page)
}

function resetFilters() {
  membresStore.resetFilters()
  membresStore.fetchMembres(1)
}

function openCreateModal() {
  selectedMembre.value = null
  showModal.value = true
}

function openEditModal(membre: Membre) {
  selectedMembre.value = membre
  showModal.value = true
}

async function handleSubmit(data: MembreFormPayload) {
  try {
    if (selectedMembre.value) {
      await membresStore.updateMembre(selectedMembre.value.id, data)
    } else {
      await membresStore.createMembre(data)
    }
    showModal.value = false
  } catch (err) {
    // Error handled by store/notification
  }
}

function confirmDelete(id: number) {
  memberToDeleteId.value = id
  showDeleteModal.value = true
}

async function doDelete() {
  if (!memberToDeleteId.value) return
  isDeleting.value = true
  try {
    await membresStore.deleteMembre(memberToDeleteId.value)
    showDeleteModal.value = false
  } finally {
    isDeleting.value = false
  }
}
</script>
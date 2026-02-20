import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Membre, MembreFormPayload, MembreFilter, PaginationMeta } from '@/types/membre.types'
import { membresService } from '@/services/membres.service'
import { useNotificationStore } from './notification.store'

export const useMembresStore = defineStore('membres', () => {
  // ── State ──────────────────────────────────────────────────────────────
  const membres          = ref<Membre[]>([])
  const selectedMembre   = ref<Membre | null>(null)
  const loading          = ref(false)
  const submitting       = ref(false)
  const search           = ref('')
  const filter           = ref<MembreFilter>('all')
  const meta             = ref<PaginationMeta>({
    current_page: 1,
    total:        0,
    per_page:     10,
    last_page:    1,
  })

  // ── Getters ────────────────────────────────────────────────────────────
  const hasMembers  = computed(() => membres.value.length > 0)
  const activeCount = computed(() => membres.value.filter((m) => m.statut === 'actif').length)

  // ── Actions ────────────────────────────────────────────────────────────

  async function fetchMembres(page = 1): Promise<void> {
    loading.value = true
    try {
      const params: Record<string, unknown> = { page }
      if (search.value.trim()) params.q = search.value.trim()
      if (filter.value !== 'all')  params.statut = filter.value

      const response = await membresService.getAll(params)
      membres.value  = response.data
      meta.value     = response.meta
    } finally {
      loading.value = false
    }
  }

  async function createMembre(payload: MembreFormPayload): Promise<Membre> {
    const notify = useNotificationStore()
    submitting.value = true
    try {
      const response = await membresService.create(payload)
      membres.value.unshift(response.data)
      meta.value.total++
      notify.success('Membre créé avec succès.')
      return response.data
    } finally {
      submitting.value = false
    }
  }

  async function updateMembre(id: number, payload: Partial<MembreFormPayload>): Promise<Membre> {
    const notify = useNotificationStore()
    submitting.value = true
    try {
      const response = await membresService.update(id, payload)
      const index = membres.value.findIndex((m) => m.id === id)
      if (index !== -1) membres.value[index] = response.data
      notify.success('Membre mis à jour.')
      return response.data
    } finally {
      submitting.value = false
    }
  }

  async function deleteMembre(id: number): Promise<void> {
    const notify = useNotificationStore()
    await membresService.delete(id)
    membres.value = membres.value.filter((m) => m.id !== id)
    if (meta.value.total > 0) meta.value.total--
    notify.success('Membre supprimé.')
  }

  function selectMembre(membre: Membre | null): void {
    selectedMembre.value = membre
  }

  function resetFilters(): void {
    search.value = ''
    filter.value = 'all'
  }

  return {
    // State
    membres,
    selectedMembre,
    loading,
    submitting,
    search,
    filter,
    meta,
    // Getters
    hasMembers,
    activeCount,
    // Actions
    fetchMembres,
    createMembre,
    updateMembre,
    deleteMembre,
    selectMembre,
    resetFilters,
  }
})

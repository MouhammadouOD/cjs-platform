import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MembresTable from '@/components/membres/MembresTable.vue'

// Mock useAuthStore
vi.mock('@/stores/auth.store', () => ({
  useAuthStore: () => ({
    user: { role: 'admin' }
  })
}))

describe('MembresTable', () => {
  const mockMembres = [
    { id: 1, prenom: 'Amadou', nom: 'Diop', email: 'amadou@example.com', statut: 'actif', ville: 'Dakar', competences: ['Vue.js'] },
    { id: 2, prenom: 'Binta', nom: 'Ndiaye', email: 'binta@example.com', statut: 'inactif', ville: 'Thies', competences: [] }
  ]

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders all rows', () => {
    const wrapper = mount(MembresTable, {
      props: { membres: mockMembres as any, loading: false }
    })
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })

  it('shows skeleton rows when loading', () => {
    const wrapper = mount(MembresTable, {
      props: { membres: [], loading: true }
    })
    expect(wrapper.findAll('[data-testid="skeleton-row"]')).toHaveLength(5)
  })

  it('displays correct statut badges', () => {
    const wrapper = mount(MembresTable, {
      props: { membres: mockMembres as any, loading: false }
    })
    const badges = wrapper.findAll('[data-testid="statut-badge"]')
    expect(badges[0].text()).toContain('Actif')
    expect(badges[0].classes()).toContain('bg-green-50')
    expect(badges[1].text()).toContain('Inactif')
    expect(badges[1].classes()).toContain('bg-red-50')
  })

  it('emits edit event', async () => {
    const wrapper = mount(MembresTable, {
      props: { membres: mockMembres as any, loading: false }
    })
    await wrapper.findAll('[data-testid="edit-btn"]')[0].trigger('click')
    expect(wrapper.emitted('edit')).toBeTruthy()
    expect(wrapper.emitted('edit')?.[0]).toEqual([mockMembres[0]])
  })

  it('emits delete event', async () => {
    const wrapper = mount(MembresTable, {
      props: { membres: mockMembres as any, loading: false }
    })
    await wrapper.findAll('[data-testid="delete-btn"]')[0].trigger('click')
    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')?.[0]).toEqual([mockMembres[0].id])
  })
})

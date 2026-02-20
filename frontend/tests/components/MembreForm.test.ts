import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import MembreForm from '@/components/membres/MembreForm.vue'

describe('MembreForm', () => {
  const mockMembre = {
    id: 1,
    prenom: 'Amadou',
    nom: 'Diop',
    email: 'amadou@example.com',
    telephone: '+221 77 123 45 67',
    statut: 'actif',
    ville: 'Dakar',
    competences: ['Vue.js', 'Laravel']
  }

  it('renders correctly in create mode', () => {
    const wrapper = mount(MembreForm, {
      props: { membre: null }
    })
    expect(wrapper.find('h1').exists()).toBe(false) // No h1 in form
    const inputs = wrapper.findAll('input')
    expect(inputs[0].element.value).toBe('')
    expect(wrapper.find('button[type="submit"]').text()).toBe('Enregistrer')
  })

  it('renders correctly in edit mode', () => {
    const wrapper = mount(MembreForm, {
      props: { membre: mockMembre as any }
    })
    expect(wrapper.findAll('input')[0].element.value).toBe('Amadou')
    expect(wrapper.findAll('input')[1].element.value).toBe('Diop')
    expect(wrapper.find('button[type="submit"]').text()).toBe('Mettre à jour')
  })

  it('emits submit event with form data when valid', async () => {
    const wrapper = mount(MembreForm, {
      props: { membre: null }
    })
    
    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('Binta')
    await inputs[1].setValue('Ndiaye')
    await inputs[2].setValue('binta@example.com')
    
    await wrapper.find('form').trigger('submit.prevent')
    
    expect(wrapper.emitted('submit')).toBeTruthy()
    const payload = wrapper.emitted('submit')?.[0][0] as any
    expect(payload.prenom).toBe('Binta')
    expect(payload.nom).toBe('Ndiaye')
    expect(payload.email).toBe('binta@example.com')
  })

  it('shows error if required fields are missing', async () => {
    const wrapper = mount(MembreForm, {
      props: { membre: null }
    })
    
    await wrapper.find('form').trigger('submit.prevent')
    
    expect(wrapper.emitted('submit')).toBeFalsy()
    expect(wrapper.html()).toContain('Ce champ est obligatoire')
  })

  it('adds and removes competences', async () => {
    const wrapper = mount(MembreForm, {
      props: { membre: mockMembre as any }
    })
    
    // Initial competences
    expect(wrapper.findAll('[data-testid="comp-badge"]')).toHaveLength(2)
    
    // Add new
    const compInput = wrapper.findAll('input').find(i => i.attributes('placeholder')?.includes('Ex: Laravel'))
    await compInput?.setValue('TypeScript')
    await wrapper.find('button[type="button"]').trigger('click')
    
    expect(wrapper.findAll('[data-testid="comp-badge"]')).toHaveLength(3)
    
    // Remove one
    await wrapper.findAll('button.hover\\:text-cjs-rouge')[0].trigger('click')
    expect(wrapper.findAll('[data-testid="comp-badge"]')).toHaveLength(2)
  })
})

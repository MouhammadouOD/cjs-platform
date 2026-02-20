import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseInput from '@/components/common/BaseInput.vue'

describe('BaseInput', () => {
  it('renders label when provided', () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: '' } })
    expect(wrapper.find('label').text()).toContain('Email')
  })

  it('shows error message when error prop is set', () => {
    const wrapper = mount(BaseInput, {
      props: { label: 'Email', modelValue: '', error: 'Email invalide' },
    })
    expect(wrapper.text()).toContain('Email invalide')
  })

  it('applies error style when error prop is set', () => {
    const wrapper = mount(BaseInput, {
      props: { label: 'Email', modelValue: '', error: 'Erreur' },
    })
    expect(wrapper.find('input').classes()).toContain('input-error')
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(BaseInput, { props: { label: 'Nom', modelValue: '' } })
    const input = wrapper.find('input')
    await input.setValue('Diallo')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Diallo'])
  })

  it('shows required asterisk when required is true', () => {
    const wrapper = mount(BaseInput, {
      props: { label: 'Email', modelValue: '', required: true },
    })
    expect(wrapper.html()).toContain('*')
  })

  it('sets input type correctly', () => {
    const wrapper = mount(BaseInput, {
      props: { label: 'Password', modelValue: '', type: 'password' },
    })
    expect(wrapper.find('input').attributes('type')).toBe('password')
  })
})

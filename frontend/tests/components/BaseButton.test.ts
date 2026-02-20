import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '@/components/common/BaseButton.vue'

describe('BaseButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(BaseButton, { slots: { default: 'Cliquer' } })
    expect(wrapper.text()).toContain('Cliquer')
  })

  it('applies primary variant class by default', () => {
    const wrapper = mount(BaseButton)
    expect(wrapper.classes()).toContain('btn-primary')
  })

  it('applies danger variant class when variant=danger', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'danger' } })
    expect(wrapper.classes()).toContain('btn-danger')
  })

  it('applies secondary variant class when variant=secondary', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'secondary' } })
    expect(wrapper.classes()).toContain('btn-secondary')
  })

  it('applies ghost variant class when variant=ghost', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'ghost' } })
    expect(wrapper.classes()).toContain('btn-ghost')
  })

  it('is disabled when disabled prop is true', () => {
    const wrapper = mount(BaseButton, { props: { disabled: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('shows spinner when loading is true', () => {
    const wrapper = mount(BaseButton, { props: { loading: true } })
    expect(wrapper.find('[data-testid="spinner"]').exists()).toBe(true)
  })

  it('is disabled when loading is true', () => {
    const wrapper = mount(BaseButton, { props: { loading: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(BaseButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(BaseButton, { props: { disabled: true } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })
})

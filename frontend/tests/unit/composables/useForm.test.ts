import { describe, it, expect } from 'vitest'
import { useForm } from '@/composables/useForm'

describe('useForm composable', () => {
  const initialValues = { email: '', password: '' }
  const rules = {
    email: [(v: string) => v ? null : 'Required'],
    password: [(v: string) => v.length >= 8 ? null : 'Too short']
  }

  it('initializes with default values', () => {
    const { values } = useForm(initialValues)
    expect(values.email).toBe('')
    expect(values.password).toBe('')
  })

  it('validates a specific field', () => {
    const { values, errors, validateField } = useForm(initialValues, rules)
    
    expect(validateField('email')).toBe(false)
    expect(errors.email).toBe('Required')

    values.email = 'test@example.com'
    expect(validateField('email')).toBe(true)
    expect(errors.email).toBeUndefined()
  })

  it('validates all fields', () => {
    const { values, validateAll, isValid } = useForm(initialValues, rules)
    
    expect(validateAll()).toBe(false)
    expect(isValid.value).toBe(false)

    values.email = 'test@example.com'
    values.password = '12345678'
    expect(validateAll()).toBe(true)
    expect(isValid.value).toBe(true)
  })

  it('resets the form', () => {
    const { values, errors, validateField, resetForm } = useForm(initialValues, rules)
    
    values.email = ''
    validateField('email')
    expect(errors.email).toBeDefined()

    resetForm()
    expect(values.email).toBe('')
    expect(errors.email).toBeUndefined()
  })
})

import { ref, reactive, computed } from 'vue'

export type ValidationRule = (value: any) => string | null

export function useForm<T extends Record<string, any>>(
  initialValues: T,
  validationRules: Partial<Record<keyof T, ValidationRule[]>> = {}
) {
  const values = reactive({ ...initialValues })
  const errors = reactive<Partial<Record<keyof T, string>>>({})
  const isSubmitting = ref(false)

  const validateField = (field: keyof T) => {
    const rules = validationRules[field]
    if (!rules) return true

    for (const rule of rules) {
      const error = rule(values[field])
      if (error) {
        errors[field] = error
        return false
      }
    }

    errors[field] = undefined
    return true
  }

  const validateAll = () => {
    let isValid = true
    for (const field in validationRules) {
      if (!validateField(field as keyof T)) {
        isValid = false
      }
    }
    return isValid
  }

  const resetForm = () => {
    Object.assign(values, initialValues)
    for (const key in errors) {
      errors[key] = undefined
    }
  }

  const isValid = computed(() => {
    for (const field in validationRules) {
      const rules = validationRules[field]
      if (rules) {
        for (const rule of rules) {
          if (rule(values[field])) return false
        }
      }
    }
    return true
  })

  return {
    values,
    errors,
    isSubmitting,
    isValid,
    validateField,
    validateAll,
    resetForm
  }
}

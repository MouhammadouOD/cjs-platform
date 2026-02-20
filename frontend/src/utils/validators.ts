/**
 * Client-side validation utilities.
 * Each validator returns null on success or an error message string on failure.
 */
export type Validator = (value: string) => string | null

export const required =
  (msg = 'Ce champ est obligatoire'): Validator =>
  (value) =>
    value?.trim() ? null : msg

export const isEmail =
  (msg = 'Adresse email invalide'): Validator =>
  (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : msg

export const minLength =
  (min: number, msg?: string): Validator =>
  (value) =>
    (value?.length ?? 0) >= min ? null : (msg ?? `Minimum ${min} caractères requis`)

export const maxLength =
  (max: number, msg?: string): Validator =>
  (value) =>
    (value?.length ?? 0) <= max ? null : (msg ?? `Maximum ${max} caractères autorisés`)

export const hasUppercase =
  (msg = 'Doit contenir au moins une lettre majuscule'): Validator =>
  (value) =>
    /[A-Z]/.test(value) ? null : msg

export const hasNumber =
  (msg = 'Doit contenir au moins un chiffre'): Validator =>
  (value) =>
    /\d/.test(value) ? null : msg

export const hasSymbol =
  (msg = 'Doit contenir au moins un caractère spécial (!@#$%...)'): Validator =>
  (value) =>
    /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value) ? null : msg

export const matches =
  (getOther: () => string, msg = 'Les mots de passe ne correspondent pas'): Validator =>
  (value) =>
    value === getOther() ? null : msg

export const isSenegalPhone =
  (msg = 'Format attendu : +221 7X XXX XXXX'): Validator =>
  (value) =>
    !value || /^\+221\s?[0-9]{2}\s?[0-9]{3}\s?[0-9]{4}$/.test(value) ? null : msg

export const isPastDate =
  (msg = 'La date doit être dans le passé'): Validator =>
  (value) => {
    if (!value) return null
    return new Date(value) < new Date() ? null : msg
  }

export const minAge =
  (years: number, msg?: string): Validator =>
  (value) => {
    if (!value) return null
    const birthDate = new Date(value)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    const actualAge = m < 0 || (m === 0 && today.getDate() < birthDate.getDate()) ? age - 1 : age
    return actualAge >= years ? null : (msg ?? `Âge minimum requis : ${years} ans`)
  }

/**
 * Maps Laravel validation error format to a flat record of field → first error.
 */
export const mapServerErrors = (
  serverErrors: Record<string, string[]>,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(serverErrors).map(([key, messages]) => [key, messages[0]]),
  )

/**
 * Runs an array of validators against a value and returns the first error found.
 */
export const runValidators = (value: string, validators: Validator[]): string | null => {
  for (const validator of validators) {
    const error = validator(value)
    if (error !== null) return error
  }
  return null
}

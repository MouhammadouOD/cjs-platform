/**
 * Utility functions for formatting values in templates.
 */

/**
 * Formats a date string to a French locale date.
 * @example formatDate('1995-06-15') → '15 juin 1995'
 */
export const formatDate = (date: string | null | undefined): string => {
  if (!date) return '—'
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

/**
 * Formats a datetime string to a short French locale date.
 * @example formatShortDate('2024-01-15T10:30:00') → '15/01/2024'
 */
export const formatShortDate = (date: string | null | undefined): string => {
  if (!date) return '—'
  return new Intl.DateTimeFormat('fr-FR').format(new Date(date))
}

/**
 * Truncates a string to a given length and appends '...'
 */
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str
  return str.substring(0, maxLength) + '…'
}

/**
 * Returns the full name (prenom + nom) with proper capitalization.
 */
export const fullName = (prenom: string, nom: string): string =>
  `${capitalize(prenom)} ${capitalize(nom)}`

/**
 * Capitalizes the first letter of a string.
 */
export const capitalize = (str: string): string =>
  str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : ''

/**
 * Returns initials from prenom and nom.
 * @example initials('Mamadou', 'Diallo') → 'MD'
 */
export const initials = (prenom: string, nom: string): string =>
  `${prenom?.charAt(0) ?? ''}${nom?.charAt(0) ?? ''}`.toUpperCase()

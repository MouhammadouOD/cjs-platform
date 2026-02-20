import { describe, it, expect } from 'vitest'
import {
  required,
  isEmail,
  minLength,
  maxLength,
  hasUppercase,
  hasNumber,
  hasSymbol,
  matches,
  isSenegalPhone,
  isPastDate,
  minAge,
  mapServerErrors,
  runValidators,
} from '@/utils/validators'

describe('validators', () => {
  describe('required', () => {
    it('returns null for non-empty string', () => {
      expect(required()('hello')).toBeNull()
    })

    it('returns error for empty string', () => {
      expect(required()('')).toBe('Ce champ est obligatoire')
    })

    it('returns error for whitespace-only string', () => {
      expect(required()('   ')).toBe('Ce champ est obligatoire')
    })

    it('accepts custom message', () => {
      expect(required('Obligatoire!')('')).toBe('Obligatoire!')
    })
  })

  describe('isEmail', () => {
    it('returns null for valid email', () => {
      expect(isEmail()('mamadou@cjs.sn')).toBeNull()
      expect(isEmail()('test@example.com')).toBeNull()
    })

    it('returns error for invalid email', () => {
      expect(isEmail()('not-an-email')).toBeTruthy()
      expect(isEmail()('@domain.com')).toBeTruthy()
      expect(isEmail()('test@')).toBeTruthy()
    })
  })

  describe('minLength', () => {
    it('returns null when length is sufficient', () => {
      expect(minLength(3)('abc')).toBeNull()
      expect(minLength(3)('abcd')).toBeNull()
    })

    it('returns error when too short', () => {
      expect(minLength(8)('short')).toBeTruthy()
    })

    it('accepts custom message', () => {
      expect(minLength(10, 'Trop court')('abc')).toBe('Trop court')
    })
  })

  describe('maxLength', () => {
    it('returns null when within limit', () => {
      expect(maxLength(10)('hello')).toBeNull()
    })

    it('returns error when exceeds limit', () => {
      expect(maxLength(5)('toolong')).toBeTruthy()
    })
  })

  describe('hasUppercase', () => {
    it('returns null when string contains uppercase', () => {
      expect(hasUppercase()('HelloWorld')).toBeNull()
    })

    it('returns error when no uppercase', () => {
      expect(hasUppercase()('lowercase')).toBeTruthy()
    })
  })

  describe('hasNumber', () => {
    it('returns null when string contains number', () => {
      expect(hasNumber()('pass1word')).toBeNull()
    })

    it('returns error when no number', () => {
      expect(hasNumber()('password')).toBeTruthy()
    })
  })

  describe('hasSymbol', () => {
    it('returns null when string contains symbol', () => {
      expect(hasSymbol()('pass!word')).toBeNull()
      expect(hasSymbol()('pass@word')).toBeNull()
    })

    it('returns error when no symbol', () => {
      expect(hasSymbol()('password123')).toBeTruthy()
    })
  })

  describe('matches', () => {
    it('returns null when values match', () => {
      let password = 'Secret123!'
      expect(matches(() => password)('Secret123!')).toBeNull()
    })

    it('returns error when values do not match', () => {
      expect(matches(() => 'correct')('wrong')).toBeTruthy()
    })
  })

  describe('isSenegalPhone', () => {
    it('returns null for empty value (optional field)', () => {
      expect(isSenegalPhone()('')).toBeNull()
    })

    it('returns null for valid Senegalese number', () => {
      expect(isSenegalPhone()('+221 77 123 4567')).toBeNull()
      expect(isSenegalPhone()('+221771234567')).toBeNull()
    })

    it('returns error for invalid format', () => {
      expect(isSenegalPhone()('0612345678')).toBeTruthy()
      expect(isSenegalPhone()('123')).toBeTruthy()
    })
  })

  describe('isPastDate', () => {
    it('returns null for empty value', () => {
      expect(isPastDate()('')).toBeNull()
    })

    it('returns null for a past date', () => {
      expect(isPastDate()('1990-01-01')).toBeNull()
    })

    it('returns error for a future date', () => {
      expect(isPastDate()('2099-01-01')).toBeTruthy()
    })
  })

  describe('minAge', () => {
    it('returns null for empty value', () => {
      expect(minAge(16)('')).toBeNull()
    })

    it('returns null when age is sufficient', () => {
      // 30 years ago
      const date = new Date()
      date.setFullYear(date.getFullYear() - 30)
      expect(minAge(16)(date.toISOString().split('T')[0])).toBeNull()
    })

    it('returns error when too young', () => {
      // 5 years ago
      const date = new Date()
      date.setFullYear(date.getFullYear() - 5)
      expect(minAge(16)(date.toISOString().split('T')[0])).toBeTruthy()
    })
  })

  describe('mapServerErrors', () => {
    it('maps server error format to first-message-per-field', () => {
      const serverErrors = {
        email:    ['Cet email est déjà utilisé.', 'Second error'],
        password: ['Trop court.'],
      }
      const result = mapServerErrors(serverErrors)
      expect(result.email).toBe('Cet email est déjà utilisé.')
      expect(result.password).toBe('Trop court.')
    })
  })

  describe('runValidators', () => {
    it('returns null when all validators pass', () => {
      expect(runValidators('test@cjs.sn', [required(), isEmail()])).toBeNull()
    })

    it('returns the first error found', () => {
      expect(runValidators('', [required(), isEmail()])).toBe('Ce champ est obligatoire')
    })
  })
})

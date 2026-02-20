import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'
import type { User } from '@/types/auth.types'

// Mock the auth service to avoid real HTTP calls in tests
vi.mock('@/services/auth.service', () => ({
  authService: {
    login:   vi.fn(),
    register: vi.fn(),
    logout:   vi.fn(),
    getUser:  vi.fn(),
  },
}))

// Mock window.location
Object.defineProperty(window, 'location', {
  value: { href: '', pathname: '/' },
  writable: true,
})

const mockUser: User = {
  id:     1,
  name:   'Diallo',
  prenom: 'Mamadou',
  email:  'mamadou@cjs.sn',
  role:   'admin',
}

describe('auth.store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('initializes with null user', () => {
    const store = useAuthStore()
    expect(store.user).toBeNull()
  })

  it('reads token from localStorage on init', () => {
    localStorage.setItem('cjs_token', 'existing-token-123')
    const store = useAuthStore()
    expect(store.token).toBe('existing-token-123')
  })

  it('isAuthenticated is false when no token and no user', () => {
    const store = useAuthStore()
    expect(store.isAuthenticated).toBe(false)
  })

  it('isAuthenticated is true after setAuth', () => {
    const store = useAuthStore()
    store.setAuth(mockUser, 'token-abc')
    expect(store.isAuthenticated).toBe(true)
  })

  it('isAdmin returns true for admin role', () => {
    const store = useAuthStore()
    store.setAuth(mockUser, 'token-abc')
    expect(store.isAdmin).toBe(true)
  })

  it('isAdmin returns false for membre role', () => {
    const store = useAuthStore()
    store.setAuth({ ...mockUser, role: 'membre' }, 'token-abc')
    expect(store.isAdmin).toBe(false)
  })

  it('fullName combines prenom and name', () => {
    const store = useAuthStore()
    store.setAuth(mockUser, 'token-abc')
    expect(store.fullName).toBe('Mamadou Diallo')
  })

  it('setAuth persists token to localStorage', () => {
    const store = useAuthStore()
    store.setAuth(mockUser, 'my-token')
    expect(localStorage.getItem('cjs_token')).toBe('my-token')
  })

  it('clearAuth removes user, token, and localStorage', () => {
    const store = useAuthStore()
    store.setAuth(mockUser, 'my-token')
    store.clearAuth()
    expect(store.user).toBeNull()
    expect(store.token).toBeNull()
    expect(store.isAuthenticated).toBe(false)
    expect(localStorage.getItem('cjs_token')).toBeNull()
  })

  it('login calls authService and sets auth on success', async () => {
    const { authService } = await import('@/services/auth.service')
    vi.mocked(authService.login).mockResolvedValueOnce({
      message: 'Connexion réussie.',
      data:    mockUser,
      token:   'new-token-from-server',
    })

    const store = useAuthStore()
    await store.login({ email: 'mamadou@cjs.sn', password: 'SecurePass123!' })

    expect(store.isAuthenticated).toBe(true)
    expect(store.token).toBe('new-token-from-server')
    expect(store.user).toEqual(mockUser)
  })

  it('login sets error message on failure', async () => {
    const { authService } = await import('@/services/auth.service')
    vi.mocked(authService.login).mockRejectedValueOnce({
      response: { data: { message: 'Identifiants incorrects.' } },
    })

    const store = useAuthStore()
    await expect(store.login({ email: 'bad@test.com', password: 'wrong' })).rejects.toBeTruthy()
    expect(store.error).toBe('Identifiants incorrects.')
    expect(store.isAuthenticated).toBe(false)
  })

  it('logout calls authService and clears auth', async () => {
    const { authService } = await import('@/services/auth.service')
    vi.mocked(authService.logout).mockResolvedValueOnce(undefined)

    const store = useAuthStore()
    store.setAuth(mockUser, 'my-token')
    await store.logout()

    expect(store.isAuthenticated).toBe(false)
    expect(localStorage.getItem('cjs_token')).toBeNull()
  })
})

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, LoginCredentials, RegisterPayload } from '@/types/auth.types'
import { authService } from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {
  // ── State ──────────────────────────────────────────────────────────────
  const user    = ref<User | null>(null)
  const token   = ref<string | null>(localStorage.getItem('cjs_token'))
  const loading = ref(false)
  const error   = ref<string | null>(null)

  // ── Getters ────────────────────────────────────────────────────────────
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin         = computed(() => user.value?.role === 'admin')
  const fullName        = computed(() =>
    user.value ? `${user.value.prenom} ${user.value.name}` : '',
  )

  // ── Actions ────────────────────────────────────────────────────────────

  async function login(credentials: LoginCredentials): Promise<void> {
    loading.value = true
    error.value   = null
    try {
      const response = await authService.login(credentials)
      _setAuth(response.data, response.token)
    } catch (err: unknown) {
      const msg = _extractErrorMessage(err)
      error.value = msg
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(payload: RegisterPayload): Promise<void> {
    loading.value = true
    error.value   = null
    try {
      const response = await authService.register(payload)
      _setAuth(response.data, response.token)
    } catch (err: unknown) {
      const msg = _extractErrorMessage(err)
      error.value = msg
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    try {
      await authService.logout()
    } finally {
      clearAuth()
    }
  }

  /**
   * Fetch the authenticated user from the API.
   * Called on app init when a token exists in localStorage.
   */
  async function fetchUser(): Promise<void> {
    if (!token.value) return
    try {
      const response = await authService.getUser()
      user.value = response.data
    } catch {
      clearAuth()
    }
  }

  /**
   * Manually set auth state (used by tests and after register/login).
   */
  function setAuth(userData: User, tokenValue: string): void {
    _setAuth(userData, tokenValue)
  }

  function clearAuth(): void {
    user.value  = null
    token.value = null
    localStorage.removeItem('cjs_token')
  }

  // ── Private helpers ────────────────────────────────────────────────────

  function _setAuth(userData: User, tokenValue: string): void {
    user.value  = userData
    token.value = tokenValue
    localStorage.setItem('cjs_token', tokenValue)
  }

  function _extractErrorMessage(err: unknown): string {
    if (err && typeof err === 'object' && 'response' in err) {
      const axiosErr = err as { response?: { data?: { message?: string } } }
      return axiosErr.response?.data?.message ?? 'Une erreur est survenue.'
    }
    return 'Une erreur est survenue.'
  }

  return {
    // State
    user,
    token,
    loading,
    error,
    // Getters
    isAuthenticated,
    isAdmin,
    fullName,
    // Actions
    login,
    register,
    logout,
    fetchUser,
    setAuth,
    clearAuth,
  }
})

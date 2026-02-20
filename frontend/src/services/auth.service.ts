import api from './api'
import type { AuthResponse, LoginCredentials, RegisterPayload, User } from '@/types/auth.types'
import type { ApiResponse } from '@/types/api.types'

export const authService = {
  /**
   * Register a new user account.
   */
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    return data
  },

  /**
   * Login with email and password, returns user + token.
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', credentials)
    return data
  },

  /**
   * Logout the current session (revokes the token server-side).
   */
  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },

  /**
   * Fetch the currently authenticated user profile.
   */
  async getUser(): Promise<ApiResponse<User>> {
    const { data } = await api.get<ApiResponse<User>>('/auth/user')
    return data
  },
}

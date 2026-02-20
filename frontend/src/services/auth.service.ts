import api from './api'
import axios from 'axios'
import type { AuthResponse, LoginCredentials, RegisterPayload, User } from '@/types/auth.types'
import type { ApiResponse } from '@/types/api.types'

export const authService = {
  /**
   * Get CSRF cookie for Sanctum.
   */
  async getCsrfCookie(): Promise<void> {
    // Note: Use direct axios if baseURL has /api, but baseURL is http://localhost:8000/api
    // so we need to go one level up to reach /sanctum/csrf-cookie
    await axios.get(`${import.meta.env.VITE_API_URL}/sanctum/csrf-cookie`, { withCredentials: true })
  },

  /**
   * Register a new user account.
   */
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await this.getCsrfCookie()
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    return data
  },

  /**
   * Login with email and password, returns user + token.
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await this.getCsrfCookie()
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

import axios from 'axios'

/**
 * Axios instance pre-configured for the CJS Platform API.
 *
 * - baseURL: VITE_API_URL/api (e.g. http://localhost:8000/api)
 * - Request interceptor: attaches Bearer token from localStorage
 * - Response interceptor: on 401 clears auth state and redirects to /login
 */
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
})

// ── Request interceptor: attach Authorization header ──────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cjs_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// ── Response interceptor: handle 401 globally ─────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear stored token and redirect to login
      localStorage.removeItem('cjs_token')
      // Avoid circular import: use window.location for redirect
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

export default api

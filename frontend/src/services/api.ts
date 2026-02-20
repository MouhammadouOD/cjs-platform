import axios from 'axios'

/**
 * Get cookie value by name
 */
function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null
  return null
}

/**
 * Axios instance pre-configured for the CJS Platform API.
 *
 * - baseURL: VITE_API_URL/api (e.g. http://localhost:8000/api)
 * - Request interceptor: attaches Bearer token and CSRF token from localStorage
 * - Response interceptor: on 401 clears auth state and redirects to /login
 */
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
})

// ── Request interceptor: attach Authorization and CSRF headers ───────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cjs_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // Add CSRF token for Sanctum
    const csrfToken = getCookie('XSRF-TOKEN')
    if (csrfToken) {
      config.headers['X-CSRF-TOKEN'] = csrfToken
    }
    return config
  },
  (error) => Promise.reject(error),
)

// ── Response interceptor: handle 401 globally ─────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if it's a 401 Unauthorized
    if (error.response?.status === 401) {
      // Clear all auth-related storage
      localStorage.removeItem('cjs_token')
      sessionStorage.clear()
      
      // Avoid redirecting if we're already on login/register/landing
      const publicPaths = ['/login', '/register', '/']
      if (!publicPaths.includes(window.location.pathname)) {
        const currentPath = window.location.pathname + window.location.search
        window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}&reason=expired`
      }
    }
    return Promise.reject(error)
  },
)

export default api

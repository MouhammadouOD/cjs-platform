export interface User {
  id: number
  name: string
  prenom: string
  email: string
  role: 'admin' | 'membre'
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  prenom: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthResponse {
  message: string
  data: User
  token: string
}

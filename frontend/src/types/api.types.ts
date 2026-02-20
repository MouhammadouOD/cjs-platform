export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiValidationError {
  message: string
  errors: Record<string, string[]>
}

export interface DashboardStats {
  total_membres: number
  membres_actifs: number
  membres_inactifs: number
  nouveaux_ce_mois: number
  villes_representation: number
}

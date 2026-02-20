import api from './api'
import type { DashboardStats } from '@/types/api.types'
import type { ApiResponse } from '@/types/api.types'

export const dashboardService = {
  /**
   * Fetch dashboard statistics (totals, actifs, inactifs, etc.)
   */
  async getStats(): Promise<ApiResponse<DashboardStats>> {
    const { data } = await api.get<ApiResponse<DashboardStats>>('/api/dashboard/stats')
    return data
  },
}

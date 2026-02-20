import api from './api'
import type { Membre, MembreFormPayload, PaginatedMembres } from '@/types/membre.types'
import type { ApiResponse } from '@/types/api.types'

export interface MembresQueryParams {
  page?: number
  q?: string
  statut?: 'actif' | 'inactif'
}

export const membresService = {
  /**
   * Fetch paginated list of membres with optional search and filter.
   */
  async getAll(params: MembresQueryParams = {}): Promise<PaginatedMembres> {
    const { data } = await api.get<PaginatedMembres>('/api/membres', { params })
    return data
  },

  /**
   * Fetch a single membre by ID.
   */
  async getById(id: number): Promise<ApiResponse<Membre>> {
    const { data } = await api.get<ApiResponse<Membre>>(`/api/membres/${id}`)
    return data
  },

  /**
   * Create a new membre.
   */
  async create(payload: MembreFormPayload): Promise<ApiResponse<Membre>> {
    const { data } = await api.post<ApiResponse<Membre>>('/api/membres', payload)
    return data
  },

  /**
   * Update an existing membre.
   */
  async update(id: number, payload: Partial<MembreFormPayload>): Promise<ApiResponse<Membre>> {
    const { data } = await api.put<ApiResponse<Membre>>(`/api/membres/${id}`, payload)
    return data
  },

  /**
   * Delete a membre by ID (admin only).
   */
  async delete(id: number): Promise<void> {
    await api.delete(`/api/membres/${id}`)
  },
}

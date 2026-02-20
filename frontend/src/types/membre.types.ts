export type MembreStatut = 'actif' | 'inactif'
export type MembreFilter = 'all' | MembreStatut

export interface Membre {
  id: number
  user_id?: number
  nom: string
  prenom: string
  email: string
  telephone?: string
  ville?: string
  competences?: string[]
  statut: MembreStatut
  date_naissance?: string
  adresse?: string
  created_at: string
  updated_at: string
}

export interface MembreFormPayload {
  nom: string
  prenom: string
  email: string
  telephone?: string
  ville?: string
  competences?: string[]
  statut: MembreStatut
  date_naissance?: string
  adresse?: string
}

export interface PaginationMeta {
  current_page: number
  total: number
  per_page: number
  last_page: number
}

export interface PaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export interface PaginatedMembres {
  data: Membre[]
  meta: PaginationMeta
  links: PaginationLinks
}

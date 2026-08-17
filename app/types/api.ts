export interface ApiInfo {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export interface ApiListResponse<T> {
  info: ApiInfo
  results: T[]
}

export interface ApiResourceRef {
  name: string
  url: string
}

export interface Character {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  type: string
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown'
  origin: ApiResourceRef
  location: ApiResourceRef
  image: string
  episode: string[]
  url: string
  created: string
}

export interface Location {
  id: number
  name: string
  type: string
  dimension: string
  residents: string[]
  url: string
  created: string
}

export interface Episode {
  id: number
  name: string
  air_date: string
  episode: string
  characters: string[]
  url: string
  created: string
}

export type FavoriteType = 'character' | 'location' | 'episode'

export interface FavoriteItem {
  type: FavoriteType
  id: number
  name: string
  subtitle: string
  image?: string
}

import type {
  ApiListResponse,
  Character,
  Episode,
  Location,
} from '~/types/api'

export function useRickAndMortyApi() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBase as string

  async function fetchList<T>(endpoint: string, page = 1): Promise<ApiListResponse<T>> {
    return await $fetch<ApiListResponse<T>>(`${baseUrl}/${endpoint}`, {
      query: { page },
    })
  }

  async function fetchOne<T>(endpoint: string, id: number): Promise<T> {
    return await $fetch<T>(`${baseUrl}/${endpoint}/${id}`)
  }

  async function fetchMany<T>(endpoint: string, ids: number[]): Promise<T[]> {
    if (ids.length === 0) {
      return []
    }

    const data = await $fetch<T | T[]>(`${baseUrl}/${endpoint}/${ids.join(',')}`)

    return Array.isArray(data) ? data : [data]
  }

  return {
    fetchCharacters: (page = 1) => fetchList<Character>('character', page),
    fetchCharacter: (id: number) => fetchOne<Character>('character', id),
    fetchCharactersByIds: (ids: number[]) => fetchMany<Character>('character', ids),

    fetchLocations: (page = 1) => fetchList<Location>('location', page),
    fetchLocation: (id: number) => fetchOne<Location>('location', id),
    fetchLocationsByIds: (ids: number[]) => fetchMany<Location>('location', ids),

    fetchEpisodes: (page = 1) => fetchList<Episode>('episode', page),
    fetchEpisode: (id: number) => fetchOne<Episode>('episode', id),
    fetchEpisodesByIds: (ids: number[]) => fetchMany<Episode>('episode', ids),
  }
}

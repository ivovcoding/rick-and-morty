import { defineStore } from 'pinia'
import type { Character, Episode, FavoriteItem, FavoriteType, Location } from '~/types/api'

const STORAGE_KEY = 'rick-and-morty-favorites'

function loadFromStorage(): FavoriteItem[] {
  if (!import.meta.client) {
    return []
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as FavoriteItem[]) : []
  }
  catch {
    return []
  }
}

function saveToStorage(items: FavoriteItem[]) {
  if (!import.meta.client) {
    return
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])

  function hydrate() {
    items.value = loadFromStorage()
  }

  if (import.meta.client) {
    hydrate()
  }

  function isFavorite(type: FavoriteType, id: number): boolean {
    return items.value.some(item => item.type === type && item.id === id)
  }

  function toggleFavorite(entry: FavoriteItem) {
    const index = items.value.findIndex(
      item => item.type === entry.type && item.id === entry.id,
    )

    if (index >= 0) {
      items.value.splice(index, 1)
    }
    else {
      items.value.push(entry)
    }

    saveToStorage(items.value)
  }

  function removeFavorite(type: FavoriteType, id: number) {
    items.value = items.value.filter(item => !(item.type === type && item.id === id))
    saveToStorage(items.value)
  }

  const characters = computed(() => items.value.filter(item => item.type === 'character'))
  const locations = computed(() => items.value.filter(item => item.type === 'location'))
  const episodes = computed(() => items.value.filter(item => item.type === 'episode'))

  function fromCharacter(character: Character): FavoriteItem {
    return {
      type: 'character',
      id: character.id,
      name: character.name,
      subtitle: `${character.species} · ${character.status}`,
      image: character.image,
    }
  }

  function fromLocation(location: Location): FavoriteItem {
    return {
      type: 'location',
      id: location.id,
      name: location.name,
      subtitle: `${location.type} · ${location.dimension}`,
    }
  }

  function fromEpisode(episode: Episode): FavoriteItem {
    return {
      type: 'episode',
      id: episode.id,
      name: episode.name,
      subtitle: `${episode.episode} · ${episode.air_date}`,
    }
  }

  return {
    items,
    characters,
    locations,
    episodes,
    hydrate,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    fromCharacter,
    fromLocation,
    fromEpisode,
  }
})

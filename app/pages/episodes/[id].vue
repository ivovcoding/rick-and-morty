<template>
  <div>
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-4"
      to="/episodes"
    >
      Назад к списку
    </v-btn>

    <v-progress-linear v-if="pending" indeterminate color="primary" class="mb-4" />

    <v-alert v-else-if="error" type="error" variant="tonal">
      Эпизод не найден.
    </v-alert>

    <div v-else-if="episode">
      <div class="d-flex align-center flex-wrap ga-3 mb-4">
        <h1 class="text-h4">{{ episode.name }}</h1>
        <FavoriteButton
          :active="favorites.isFavorite('episode', episode.id)"
          @toggle="favorites.toggleFavorite(favorites.fromEpisode(episode))"
        />
      </div>

      <v-list lines="two" bg-color="transparent">
        <v-list-item title="Код эпизода" :subtitle="episode.episode" prepend-icon="mdi-identifier" />
        <v-list-item title="Дата выхода" :subtitle="episode.air_date" prepend-icon="mdi-calendar-star" />
        <v-list-item
          title="Персонажей"
          :subtitle="String(episode.characters.length)"
          prepend-icon="mdi-account-group"
        />
        <v-list-item title="Создано" :subtitle="formatDate(episode.created)" prepend-icon="mdi-calendar" />
      </v-list>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const api = useRickAndMortyApi()
const favorites = useFavoritesStore()

const id = computed(() => Number(route.params.id))

const { data: episode, pending, error } = await useAsyncData(
  () => `episode-${id.value}`,
  () => api.fetchEpisode(id.value),
  { watch: [id] },
)

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('ru-RU')
}
</script>

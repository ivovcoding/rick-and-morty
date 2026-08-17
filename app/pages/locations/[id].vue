<template>
  <div>
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-4"
      to="/locations"
    >
      Назад к списку
    </v-btn>

    <v-progress-linear v-if="pending" indeterminate color="primary" class="mb-4" />

    <v-alert v-else-if="error" type="error" variant="tonal">
      Локация не найдена.
    </v-alert>

    <div v-else-if="location">
      <div class="d-flex align-center flex-wrap ga-3 mb-4">
        <h1 class="text-h4">{{ location.name }}</h1>
        <FavoriteButton
          :active="favorites.isFavorite('location', location.id)"
          @toggle="favorites.toggleFavorite(favorites.fromLocation(location))"
        />
      </div>

      <v-list lines="two" bg-color="transparent">
        <v-list-item title="Тип" :subtitle="location.type" prepend-icon="mdi-shape" />
        <v-list-item title="Измерение" :subtitle="location.dimension" prepend-icon="mdi-orbit" />
        <v-list-item
          title="Жителей"
          :subtitle="String(location.residents.length)"
          prepend-icon="mdi-account-group"
        />
        <v-list-item title="Создано" :subtitle="formatDate(location.created)" prepend-icon="mdi-calendar" />
      </v-list>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const api = useRickAndMortyApi()
const favorites = useFavoritesStore()

const id = computed(() => Number(route.params.id))

const { data: location, pending, error } = await useAsyncData(
  () => `location-${id.value}`,
  () => api.fetchLocation(id.value),
  { watch: [id] },
)

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('ru-RU')
}
</script>

<template>
  <div>
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-4"
      to="/characters"
    >
      Назад к списку
    </v-btn>

    <v-progress-linear v-if="pending" indeterminate color="primary" class="mb-4" />

    <v-alert v-else-if="error" type="error" variant="tonal">
      Персонаж не найден.
    </v-alert>

    <v-row v-else-if="character">
      <v-col cols="12" md="4">
        <v-img :src="character.image" rounded="lg" max-height="400" cover />
      </v-col>
      <v-col cols="12" md="8">
        <div class="d-flex align-center flex-wrap ga-3 mb-4">
          <h1 class="text-h4">{{ character.name }}</h1>
          <FavoriteButton
            :active="favorites.isFavorite('character', character.id)"
            @toggle="favorites.toggleFavorite(favorites.fromCharacter(character))"
          />
        </div>

        <v-list lines="two" bg-color="transparent">
          <v-list-item title="Статус" :subtitle="character.status" prepend-icon="mdi-heart-pulse" />
          <v-list-item title="Вид" :subtitle="character.species" prepend-icon="mdi-dna" />
          <v-list-item
            v-if="character.type"
            title="Тип"
            :subtitle="character.type"
            prepend-icon="mdi-shape-outline"
          />
          <v-list-item title="Пол" :subtitle="character.gender" prepend-icon="mdi-gender-male-female" />
          <v-list-item title="Происхождение" :subtitle="character.origin.name" prepend-icon="mdi-earth" />
          <v-list-item title="Локация" :subtitle="character.location.name" prepend-icon="mdi-map-marker" />
          <v-list-item
            title="Эпизодов"
            :subtitle="String(character.episode.length)"
            prepend-icon="mdi-television"
          />
        </v-list>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const api = useRickAndMortyApi()
const favorites = useFavoritesStore()

const id = computed(() => Number(route.params.id))

const { data: character, pending, error } = await useAsyncData(
  () => `character-${id.value}`,
  () => api.fetchCharacter(id.value),
  { watch: [id] },
)
</script>

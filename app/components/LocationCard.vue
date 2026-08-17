<template>
  <AnimatedCard :index="index">
    <NuxtLink :to="`/locations/${location.id}`" class="text-decoration-none">
      <v-card-item>
        <template #prepend>
          <v-avatar color="primary" size="48">
            <v-icon>mdi-map-marker</v-icon>
          </v-avatar>
        </template>
        <v-card-title class="text-white">{{ location.name }}</v-card-title>
        <v-card-subtitle>{{ location.type }}</v-card-subtitle>
      </v-card-item>
      <v-card-text class="text-medium-emphasis">
        {{ location.dimension }}
      </v-card-text>
    </NuxtLink>
    <v-card-actions class="justify-end">
      <FavoriteButton
        :active="favorites.isFavorite('location', location.id)"
        icon-only
        @toggle="favorites.toggleFavorite(favorites.fromLocation(location))"
      />
    </v-card-actions>
  </AnimatedCard>
</template>

<script setup lang="ts">
import type { Location } from '~/types/api'

defineProps<{
  location: Location
  index?: number
}>()

const favorites = useFavoritesStore()
</script>

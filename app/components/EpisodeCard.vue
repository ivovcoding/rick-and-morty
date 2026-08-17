<template>
  <AnimatedCard :index="index">
    <NuxtLink :to="`/episodes/${episode.id}`" class="text-decoration-none">
      <v-card-item>
        <template #prepend>
          <v-avatar color="secondary" size="48">
            <v-icon>mdi-television-play</v-icon>
          </v-avatar>
        </template>
        <v-card-title class="text-white">{{ episode.name }}</v-card-title>
        <v-card-subtitle>{{ episode.episode }}</v-card-subtitle>
      </v-card-item>
      <v-card-text class="text-medium-emphasis">
        {{ episode.air_date }}
      </v-card-text>
    </NuxtLink>
    <v-card-actions class="justify-end">
      <FavoriteButton
        :active="favorites.isFavorite('episode', episode.id)"
        icon-only
        @toggle="favorites.toggleFavorite(favorites.fromEpisode(episode))"
      />
    </v-card-actions>
  </AnimatedCard>
</template>

<script setup lang="ts">
import type { Episode } from '~/types/api'

defineProps<{
  episode: Episode
  index?: number
}>()

const favorites = useFavoritesStore()
</script>

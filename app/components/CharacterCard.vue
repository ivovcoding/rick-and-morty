<template>
  <AnimatedCard :index="index" with-image>
    <NuxtLink :to="`/characters/${character.id}`" class="text-decoration-none">
      <v-img :src="character.image" height="300" cover />
      <v-card-title class="text-white">{{ character.name }}</v-card-title>
      <v-card-subtitle>{{ character.species }} · {{ character.status }}</v-card-subtitle>
    </NuxtLink>
    <v-card-actions class="justify-end">
      <FavoriteButton
        :active="favorites.isFavorite('character', character.id)"
        icon-only
        @toggle="favorites.toggleFavorite(favorites.fromCharacter(character))"
      />
    </v-card-actions>
  </AnimatedCard>
</template>

<script setup lang="ts">
import type { Character } from '~/types/api'

defineProps<{
  character: Character
  index?: number
}>()

const favorites = useFavoritesStore()
</script>

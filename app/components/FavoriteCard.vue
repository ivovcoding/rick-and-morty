<template>
  <AnimatedCard :index="index" :with-image="Boolean(item.image)">
    <NuxtLink :to="detailPath" class="text-decoration-none">
      <template v-if="item.image">
        <v-img :src="item.image" height="300" cover />
        <v-card-title class="text-white">{{ item.name }}</v-card-title>
        <v-card-subtitle>{{ item.subtitle }}</v-card-subtitle>
      </template>
      <v-card-item v-else>
        <template #prepend>
          <v-avatar :color="avatarColor" size="48">
            <v-icon>{{ avatarIcon }}</v-icon>
          </v-avatar>
        </template>
        <v-card-title class="text-white">{{ item.name }}</v-card-title>
        <v-card-subtitle>{{ item.subtitle }}</v-card-subtitle>
      </v-card-item>
    </NuxtLink>
    <v-card-actions class="justify-end">
      <FavoriteButton
        :active="true"
        icon-only
        @toggle="favorites.removeFavorite(item.type, item.id)"
      />
    </v-card-actions>
  </AnimatedCard>
</template>

<script setup lang="ts">
import type { FavoriteItem } from '~/types/api'

const props = defineProps<{
  item: FavoriteItem
  index?: number
}>()

const favorites = useFavoritesStore()

const detailPath = computed(() => {
  const routes = {
    character: 'characters',
    location: 'locations',
    episode: 'episodes',
  } as const

  return `/${routes[props.item.type]}/${props.item.id}`
})

const avatarIcon = computed(() => {
  const icons = {
    character: 'mdi-account',
    location: 'mdi-map-marker',
    episode: 'mdi-television-play',
  } as const

  return icons[props.item.type]
})

const avatarColor = computed(() => {
  const colors = {
    character: 'primary',
    location: 'primary',
    episode: 'secondary',
  } as const

  return colors[props.item.type]
})
</script>

<template>
    <v-app-bar color="surface" elevation="0" class="app-bar">
      <div class="content-container app-bar__inner">
        <v-app-bar-title class="flex-grow-1">
          <NuxtLink to="/" class="text-decoration-none text-primary font-weight-bold">
            Rick & Morty
          </NuxtLink>
        </v-app-bar-title>
  
        <v-spacer />
  
        <v-tabs v-model="tab" align-tabs="end" color="primary" density="comfortable">
          <v-tab v-for="link in links" :key="link.to" :to="link.to" :value="link.to">
            <v-icon start>{{ link.icon }}</v-icon>
            {{ link.title }}
            <v-badge
              v-if="link.to === '/favorites' && favoritesCount > 0"
              :content="favoritesCount"
              color="secondary"
              inline
              class="ml-2"
            />
          </v-tab>
        </v-tabs>
      </div>
    </v-app-bar>
  </template>
  
  <script setup lang="ts">
  const route = useRoute()
  const favorites = useFavoritesStore()
  
  const links = [
    { title: 'Персонажи', to: '/characters', icon: 'mdi-account-group' },
    { title: 'Локации', to: '/locations', icon: 'mdi-map-marker-radius' },
    { title: 'Эпизоды', to: '/episodes', icon: 'mdi-television-classic' },
    { title: 'Избранное', to: '/favorites', icon: 'mdi-star' },
  ]
  
  const tab = computed({
    get: () => links.find(link => route.path.startsWith(link.to))?.to ?? '/characters',
    set: () => {},
  })
  
  const favoritesCount = computed(() => favorites.items.length)
  </script>
  
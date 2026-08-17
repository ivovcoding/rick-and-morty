<template>
  <v-app>
    <AppNavigation />
    <v-main class="app-main">
      <div class="content-container py-6">
        <NuxtPage />
      </div>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
const favorites = useFavoritesStore()

onMounted(() => {
  favorites.hydrate()
})
</script>

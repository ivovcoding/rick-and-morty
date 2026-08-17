<template>
  <div>
    <h1 class="text-h4 mb-6">Избранное</h1>

    <v-alert
      v-if="!hasFavorites"
      type="info"
      variant="tonal"
      text="Пока ничего не добавлено. Отметьте звёздочкой персонажей, локации или эпизоды в соответствующих разделах."
    />

    <template v-else>
      <section v-if="favorites.characters.length" class="mb-8">
        <h2 class="text-h5 mb-4">
          <v-icon start>mdi-account-group</v-icon>
          Персонажи
        </h2>
        <v-row>
          <v-col
            v-for="(item, index) in favorites.characters"
            :key="`character-${item.id}`"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <FavoriteCard :item="item" :index="index" />
          </v-col>
        </v-row>
      </section>

      <section v-if="favorites.locations.length" class="mb-8">
        <h2 class="text-h5 mb-4">
          <v-icon start>mdi-map-marker-radius</v-icon>
          Локации
        </h2>
        <v-row>
          <v-col
            v-for="(item, index) in favorites.locations"
            :key="`location-${item.id}`"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <FavoriteCard :item="item" :index="index" />
          </v-col>
        </v-row>
      </section>

      <section v-if="favorites.episodes.length">
        <h2 class="text-h5 mb-4">
          <v-icon start>mdi-television-classic</v-icon>
          Эпизоды
        </h2>
        <v-row>
          <v-col
            v-for="(item, index) in favorites.episodes"
            :key="`episode-${item.id}`"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <FavoriteCard :item="item" :index="index" />
          </v-col>
        </v-row>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
const favorites = useFavoritesStore()

const hasFavorites = computed(() => favorites.items.length > 0)
</script>

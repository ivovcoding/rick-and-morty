<template>
  <div>
    <h1 class="text-h4 mb-6">Локации</h1>

    <v-progress-linear v-if="pending" indeterminate color="primary" class="mb-4" />

    <v-alert v-else-if="error" type="error" variant="tonal" class="mb-4">
      Не удалось загрузить локации. Попробуйте обновить страницу.
    </v-alert>

    <template v-else-if="data">
      <v-row>
        <v-col
          v-for="(location, index) in data.results"
          :key="location.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <LocationCard :location="location" :index="index" />
        </v-col>
      </v-row>

      <PaginationControls
        v-if="data.info.pages > 1"
        v-model:page="page"
        :total-pages="data.info.pages"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const api = useRickAndMortyApi()

const page = computed({
  get: () => Number(route.query.page ?? 1),
  set: (value: number) => {
    router.push({ query: { ...route.query, page: value > 1 ? String(value) : undefined } })
  },
})

const { data, pending, error } = await useAsyncData(
  'locations-list',
  () => api.fetchLocations(page.value),
  { watch: [page] },
)
</script>

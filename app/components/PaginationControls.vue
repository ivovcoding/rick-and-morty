<template>
  <div class="d-flex justify-center align-center py-6">
    <v-pagination
      :model-value="page"
      :length="totalPages"
      :total-visible="7"
      rounded="circle"
      @update:model-value="emit('update:page', $event)"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()
</script>

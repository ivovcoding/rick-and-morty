<template>
  <v-btn
    :icon="iconOnly"
    :variant="iconOnly ? 'text' : 'outlined'"
    :color="active ? 'amber' : undefined"
    :aria-label="active ? 'Убрать из избранного' : 'Добавить в избранное'"
    @click.stop="emit('toggle')"
  >
    <v-icon>{{ active ? 'mdi-star' : 'mdi-star-outline' }}</v-icon>
    <span v-if="!iconOnly" class="ml-2">{{ active ? 'В избранном' : 'В избранное' }}</span>
  </v-btn>
</template>

<script setup lang="ts">
defineProps<{
  active: boolean
  iconOnly?: boolean
}>()

const emit = defineEmits<{
  toggle: []
}>()
</script>

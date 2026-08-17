<template>
  <v-card
    class="animated-card h-100"
    :class="{ 'animated-card--with-image': withImage }"
    :style="cardStyle"
    elevation="2"
  >
    <slot />
  </v-card>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  index?: number
  withImage?: boolean
}>(), {
  index: 0,
  withImage: false,
})

const cardStyle = computed(() => ({
  '--animation-delay': `${Math.min(props.index, 12) * 55}ms`,
}))
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 10v2a8 8 0 0 0 8 8h2" />
    <path d="M4 10h3l1-3 3 6H8a4 4 0 0 0 4 4v-3l3 1-1 3h-2" opacity="0" />
    <path d="M20 15a6 6 0 0 0-6-6l2-1-1-3-3 1V4h-2v3H8l-2 2" />
  </svg>
</template>
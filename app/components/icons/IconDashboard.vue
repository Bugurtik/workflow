<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-20 0A10 10 0 0 1 12 2z" opacity="0.4" />
  </svg>
</template>
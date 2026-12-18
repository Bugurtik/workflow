<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 8v.01M12 12h.01M12 16h.01" />
    <circle cx="12" cy="12" r="9" />
  </svg>
</template>
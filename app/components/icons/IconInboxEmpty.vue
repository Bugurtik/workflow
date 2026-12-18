<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20.5 12c0 6-4 9.5-8.5 9.5S3.5 18 3.5 12 7.5 2.5 12 2.5a9 9 0 0 1 8.5 9.5z" />
    <path d="M12 8v4l3 2" />
  </svg>
</template>
<script setup lang="ts">
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 32 })
function initials() {
  return props.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
}
</script>

<template>
  <span class="avatar" :style="{ width: size + 'px', height: size + 'px', fontSize: Math.max(10, size / 2.6) + 'px' }" aria-hidden="true">
    {{ initials() }}
  </span>
</template>

<style scoped>
.avatar {
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-panel-active);
  color: var(--color-text);
  font-weight: 600;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}
</style>
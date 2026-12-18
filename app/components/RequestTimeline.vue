<script setup lang="ts">
import type { RequestEvent } from '~/types'

defineProps<{ events: RequestEvent[] }>()
</script>

<template>
  <ol class="timeline">
    <li v-for="event in events" :key="event.id" class="timeline__item">
      <span class="timeline__dot" aria-hidden="true"></span>
      <div class="timeline__body">
        <span class="timeline__time">{{ event.time }}</span>
        <span class="timeline__text">{{ event.text }}</span>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}
.timeline__item {
  position: relative;
  display: flex;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
}
.timeline__item::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 12px;
  bottom: -4px;
  width: 1px;
  background: rgba(255, 255, 255, 0.12);
}
.timeline__item:last-child::before {
  display: none;
}
.timeline__item:last-child {
  padding-bottom: 0;
}
.timeline__dot {
  width: 11px;
  height: 11px;
  flex-shrink: 0;
  margin-top: 4px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(143, 133, 255, 0.2);
}
.timeline__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
}
.timeline__time {
  font-size: 12px;
  color: var(--color-text-muted);
  font-weight: 600;
}
.timeline__text {
  color: var(--color-text-secondary);
}
</style>
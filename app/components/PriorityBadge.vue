<script setup lang="ts">
import type { RequestPriority } from '~/types'
import { priorityMeta } from '~/data/requests'

const props = defineProps<{ priority: RequestPriority }>()
const meta = computed(() => priorityMeta[props.priority])
</script>

<template>
  <span class="priority-badge" :class="`priority-badge--${priority}`">
    <svg class="priority-badge__icon" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M4 13V3h6l-1 3h3v6H4z" />
    </svg>
    {{ meta.label }}
  </span>
</template>

<style scoped>
.priority-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  white-space: nowrap;
}
.priority-badge__icon {
  color: var(--color-normal);
}
.priority-badge--critical {
  color: var(--color-critical);
}
.priority-badge--critical .priority-badge__icon {
  color: var(--color-critical);
}
.priority-badge--high {
  color: var(--color-high);
}
.priority-badge--high .priority-badge__icon {
  color: var(--color-high);
}
.priority-badge--normal {
  color: var(--color-normal);
}
.priority-badge--normal .priority-badge__icon {
  color: var(--color-normal);
}
.priority-badge--low {
  color: var(--color-low);
}
.priority-badge--low .priority-badge__icon {
  color: var(--color-low);
}
</style>
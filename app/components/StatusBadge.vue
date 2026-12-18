<script setup lang="ts">
import type { RequestStatus } from '~/types'
import { statusMeta } from '~/data/requests'

const props = defineProps<{ status: RequestStatus }>()
const meta = computed(() => statusMeta[props.status])
</script>

<template>
  <span class="status-badge" :class="`status-badge--${status}`">
    <span class="status-badge__dot" aria-hidden="true"></span>
    {{ meta.label }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  background-color: var(--bg-status-new);
}
.status-badge__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--dot-status-new);
}
.status-badge--new {
  background-color: var(--bg-status-new);
}
.status-badge--new .status-badge__dot {
  background-color: var(--dot-status-new);
}
.status-badge--assigned {
  background-color: var(--bg-status-assigned);
}
.status-badge--assigned .status-badge__dot {
  background-color: var(--dot-status-assigned);
}
.status-badge--in-progress {
  background-color: var(--bg-status-in-progress);
}
.status-badge--in-progress .status-badge__dot {
  background-color: var(--dot-status-in-progress);
}
.status-badge--waiting {
  background-color: var(--bg-status-waiting);
}
.status-badge--waiting .status-badge__dot {
  background-color: var(--dot-status-waiting);
}
.status-badge--escalated {
  background-color: var(--bg-status-escalated);
}
.status-badge--escalated .status-badge__dot {
  background-color: var(--dot-status-escalated);
}
.status-badge--resolved {
  background-color: var(--bg-status-resolved);
}
.status-badge--resolved .status-badge__dot {
  background-color: var(--dot-status-resolved);
}
.status-badge--closed {
  background-color: var(--bg-status-closed);
}
.status-badge--closed .status-badge__dot {
  background-color: var(--dot-status-closed);
}
</style>
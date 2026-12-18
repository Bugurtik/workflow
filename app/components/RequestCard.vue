<script setup lang="ts">
import type { WorkRequest } from '~/types'

const props = withDefaults(defineProps<{ request: WorkRequest; density?: 'comfortable' | 'compact'; interactive?: boolean }>(), {
  density: 'comfortable',
  interactive: true
})
</script>

<template>
  <component
    :is="interactive ? 'NuxtLink' : 'div'"
    :to="interactive ? `/requests/${request.id}` : undefined"
    class="request-card"
    :class="{ 'request-card--compact': density === 'compact' }"
    :aria-label="interactive ? `Открыть заявку ${request.number}` : undefined"
  >
    <div class="request-card__num">{{ request.number }}</div>
    <div class="request-card__main">
      <div class="request-card__title">{{ request.title }}</div>
      <div class="request-card__meta">
        <span>{{ request.client }}</span>
        <span class="request-card__sep" aria-hidden="true">·</span>
        <span>{{ request.executor }}</span>
      </div>
    </div>
    <div class="request-card__client request-card__col">{{ request.client }}</div>
    <div class="request-card__exec request-card__col">{{ request.executor }}</div>
    <div class="request-card__status request-card__col">
      <StatusBadge :status="request.status" />
    </div>
    <div class="request-card__priority request-card__col">
      <PriorityBadge :priority="request.priority" />
    </div>
    <IconChevronDown class="request-card__chev" v-if="interactive" aria-hidden="true" />
  </component>
</template>

<style scoped>
.request-card {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'num chev'
    'main chev';
  gap: var(--space-1) var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-m);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: background 0.15s, border-color 0.15s, transform 0.05s;
}
a.request-card:hover {
  background: rgba(139, 143, 220, 0.08);
  border-color: rgba(139, 143, 220, 0.35);
}
a.request-card:active {
  transform: translateY(1px);
}
.request-card--compact {
  padding: var(--space-2) var(--space-3);
}
.request-card__num {
  grid-area: num;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-muted);
}
.request-card__main {
  grid-area: main;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}
.request-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.35;
}
.request-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-2);
  font-size: 13px;
  color: var(--color-text-secondary);
}
.request-card__sep {
  color: var(--color-text-muted);
}
.request-card__chev {
  grid-area: chev;
  align-self: center;
  width: 18px;
  height: 18px;
  color: var(--color-text-muted);
  transform: rotate(-90deg);
}
.request-card__col {
  display: none;
}

@media (min-width: 900px) {
  .request-card {
    grid-template-columns: 70px 1.4fr 1fr 1fr 150px 120px 22px;
    grid-template-areas: 'num main client exec status priority chev';
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) var(--space-4);
  }
  .request-card__num {
    font-size: 13px;
  }
  .request-card__title {
    font-size: 14px;
  }
  .request-card__col {
    display: block;
  }
  .request-card__meta {
    display: none;
  }
  .request-card__client,
  .request-card__exec {
    font-size: 13px;
    color: var(--color-text-secondary);
  }
  .request-card__status,
  .request-card__priority {
    display: flex;
  }
}
</style>
<script setup lang="ts">
import type { WorkRequest } from '~/types'
import type { Density } from '~/composables/useRequests'

defineProps<{ requests: WorkRequest[]; density?: Density }>()
</script>

<template>
  <div class="request-list" role="list" aria-label="Список заявок">
    <div class="request-list__header request-list__row" aria-hidden="true">
      <span>Номер</span><span>Заявка</span><span>Клиент</span><span>Исполнитель</span><span>Статус</span><span>Приоритет</span>
    </div>
    <li
      v-for="request in requests"
      :key="request.id"
      class="request-list__row"
    >
      <RequestCard :request="request" :density="density" />
    </li>
  </div>
</template>

<style scoped>
.request-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.request-list__header {
  display: none;
}
@media (min-width: 900px) {
  .request-list__header.request-list__row {
    display: grid;
    grid-template-columns: 70px 1.4fr 1fr 1fr 150px 120px 22px;
    gap: var(--space-4);
    padding: 0 var(--space-4);
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text-muted);
  }
}
.request-list__row {
  min-width: 0;
}
</style>
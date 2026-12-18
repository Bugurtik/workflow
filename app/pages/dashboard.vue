<script setup lang="ts">
import { useRequests } from '~/composables/useRequests'

definePageMeta({ layout: 'default' })

const { state, load, filtered } = useRequests()

onMounted(() => {
  if (state.status === 'idle') load()
})

const kpis = computed(() => [
  { label: 'Новые заявки', value: state.list.filter((r) => r.status === 'new').length, hint: '' },
  { label: 'Ожидают назначения', value: state.list.filter((r) => r.status === 'assigned').length, hint: '' },
  { label: 'В работе', value: state.list.filter((r) => ['in-progress', 'waiting'].includes(r.status)).length, hint: '' },
  { label: 'Решены', value: state.list.filter((r) => r.status === 'resolved').length, hint: '' },
  { label: 'Критично', value: state.list.filter((r) => r.priority === 'critical').length, hint: 'За эту неделю' }
])

const recent = computed(() => [...filtered.value]
  .sort((a, b) => Number(b.number.replace('#', '')) - Number(a.number.replace('#', '')))
  .slice(0, 5))
</script>

<template>
  <section class="dashboard">
    <header class="page-head">
      <h1 class="page-head__title">Рабочий день под контролем</h1>
      <p class="page-head__subtitle">Заявки, которые требуют вашего внимания</p>
    </header>

    <div class="kpis">
      <div v-for="kpi in kpis" :key="kpi.label" class="kpi">
        <span class="kpi__value">{{ kpi.value }}</span>
        <span class="kpi__label">{{ kpi.label }}</span>
        <span v-if="kpi.hint" class="kpi__hint">{{ kpi.hint }}</span>
      </div>
    </div>

    <section class="panel recent">
      <div class="panel__head">
        <h2 class="panel__title">Последние заявки</h2>
        <NuxtLink to="/requests" class="panel__link">Все заявки →</NuxtLink>
      </div>

      <div v-if="state.status === 'loading'" class="recent__state">Загружаем заявки…</div>
      <div v-else-if="state.status === 'error'" class="recent__state recent__state--error">
        Не удалось загрузить заявки.
        <AppButton variant="ghost" size="sm" @click="load">Повторить</AppButton>
      </div>
      <div v-else-if="recent.length === 0" class="recent__state">Заявок пока нет</div>
      <RequestList v-else :requests="recent" />
    </section>
  </section>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}
.page-head__title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
}
.page-head__subtitle {
  margin-top: 4px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
.kpis {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}
.kpi {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-5);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-l);
}
.kpi__value {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
}
.kpi__label {
  margin-top: var(--space-2);
  font-size: 13px;
  color: var(--color-text-secondary);
}
.kpi__hint {
  font-size: 12px;
  color: var(--color-text-muted);
}
.panel {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-l);
  padding: var(--space-5);
}
.panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}
.panel__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
}
.panel__link {
  font-size: 13px;
  color: var(--color-accent);
}
.panel__link:hover {
  color: var(--color-accent-soft);
}
.recent__state {
  padding: var(--space-8) 0;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 14px;
}
.recent__state--error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

@media (min-width: 768px) {
  .kpis {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (min-width: 1024px) {
  .kpis {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>
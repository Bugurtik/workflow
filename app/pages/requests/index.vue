<script setup lang="ts">
import { useRequests } from '~/composables/useRequests'
import { statusMeta, priorityMeta } from '~/data/requests'
import type { RequestStatus, RequestPriority } from '~/types'

definePageMeta({ layout: 'default' })

const { state, load, retry, filtered } = useRequests()

onMounted(() => {
  if (state.status === 'idle') load()
})

const statusOptions = Object.entries(statusMeta).map(([value, meta]) => ({ value, label: meta.label }))
const priorityOptions = Object.entries(priorityMeta).map(([value, meta]) => ({ value, label: meta.label }))

const hasActiveFilters = computed(
  () => state.statusFilter !== 'all' || state.priorityFilter !== 'all' || state.sort !== 'newest' || state.search.trim() !== ''
)

function resetFilters() {
  state.search = ''
  state.statusFilter = 'all'
  state.priorityFilter = 'all'
  state.sort = 'newest'
}

const showList = computed(() => state.status === 'success' || state.status === 'error')
</script>

<template>
  <section class="requests-page">
    <header class="page-head">
      <div>
        <h1 class="page-head__title">Все заявки</h1>
        <p class="page-head__subtitle">Все обращения в одном месте</p>
      </div>
    </header>

    <div class="filters-bar">
      <label class="search" aria-label="Поиск по заявкам">
        <IconSearch class="search__icon" aria-hidden="true" />
        <input
          v-model="state.search"
          type="search"
          class="search__input"
          placeholder="Поиск по заявкам…"
          :disabled="state.status === 'loading'"
        />
      </label>

      <div class="filters-bar__selects">
        <AppFilter
          id="status"
          label="Статус"
          :model-value="state.statusFilter"
          :options="statusOptions"
          @update:model-value="(v: string) => (state.statusFilter = v as RequestStatus | 'all')"
        />
        <AppFilter
          id="priority"
          label="Приоритет"
          :model-value="state.priorityFilter"
          :options="priorityOptions"
          @update:model-value="(v: string) => (state.priorityFilter = v as RequestPriority | 'all')"
        />
      </div>
    </div>

    <!-- Loading -->
    <RequestListSkeleton v-if="state.status === 'loading'" :rows="6" />

    <!-- Error -->
    <div v-else-if="state.status === 'error'" class="state-wrap" data-testid="error-state">
      <StateBlock
        icon="error"
        title="Не удалось загрузить заявки"
        message="Сервис временно недоступен. Попробуйте ещё раз."
        action-label="Повторить"
        @action="retry"
      />
    </div>

    <!-- Success / empty / no-results -->
    <template v-else-if="state.status === 'success'">
      <div v-if="filtered.length === 0" class="state-wrap">
        <StateBlock
          icon="empty"
          :title="hasActiveFilters && state.list.length > 0 ? 'Ничего не найдено' : 'Заявок пока нет'"
          :message="hasActiveFilters && state.list.length > 0 ? 'Попробуйте изменить запрос или сбросить фильтры.' : 'Обращения появятся здесь после создания.'"
          :action-label="hasActiveFilters ? 'Сбросить фильтры' : ''"
          @action="resetFilters"
        />
      </div>
      <RequestList v-else :requests="filtered" :density="state.density" />

      <p class="list-meta" v-if="filtered.length > 0">
        Показано {{ filtered.length }} из {{ state.list.length }} заявок
      </p>
    </template>

    <div v-if="showList && hasActiveFilters" class="filters-reset">
      <AppButton variant="ghost" size="sm" @click="resetFilters">Сбросить фильтры</AppButton>
    </div>
  </section>
</template>

<style scoped>
.requests-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}
.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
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
.filters-bar {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.filters-bar__selects {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.search {
  position: relative;
  display: flex;
  align-items: center;
}
.search__icon {
  position: absolute;
  left: 12px;
  color: var(--color-text-muted);
}
.search__input {
  width: 100%;
  max-width: 380px;
  padding: 10px 12px 10px 38px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-m);
  background: var(--color-panel);
  color: var(--color-text);
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.15s, background 0.15s;
}
.search__input::placeholder {
  color: var(--color-text-muted);
}
.search__input:hover:not(:disabled) {
  border-color: rgba(255, 255, 255, 0.18);
}
.search__input:focus-visible {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(143, 133, 255, 0.2);
}
.search__input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.state-wrap {
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-l);
}
.list-meta {
  margin: 0;
  text-align: left;
  font-size: 13px;
  color: var(--color-text-muted);
}
.filters-reset {
  display: flex;
}

@media (min-width: 768px) {
  .filters-bar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
  .filters-bar__selects {
    justify-content: flex-end;
  }
}
</style>
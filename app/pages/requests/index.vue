<script setup lang="ts">
import { useRequestsList, PER_PAGE } from '~/composables/useRequests'
import { statusMeta, priorityMeta } from '~/data/requests'
import type { RequestStatus, RequestPriority } from '~/types'

definePageMeta({ layout: 'default' })

const {
  requests,
  pending,
  error,
  total,
  page,
  totalPages,
  retry,
  searchInput,
  status,
  priority,
  sort,
  setStatus,
  setPriority,
  setSort,
  setPage,
  resetFilters,
  hasActiveCriteria
} = await useRequestsList()

const statusOptions = Object.entries(statusMeta).map(([value, meta]) => ({ value, label: meta.label }))
const priorityOptions = Object.entries(priorityMeta).map(([value, meta]) => ({ value, label: meta.label }))
const sortOptions = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' }
]

const isError = computed(() => error.value !== null)
const isEmpty = computed(() => !pending.value && !error.value && requests.value.length === 0)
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
          v-model="searchInput"
          type="search"
          class="search__input"
          placeholder="Поиск по заявкам…"
          aria-controls="request-list"
        />
      </label>

      <div class="filters-bar__selects">
        <AppFilter
          id="status"
          label="Статус"
          :model-value="status"
          :options="statusOptions"
          @update:model-value="(v: string) => setStatus(v as RequestStatus | 'all')"
        />
        <AppFilter
          id="priority"
          label="Приоритет"
          :model-value="priority"
          :options="priorityOptions"
          @update:model-value="(v: string) => setPriority(v as RequestPriority | 'all')"
        />
        <AppFilter
          id="sort"
          label="Сортировка"
          :model-value="sort"
          :options="sortOptions"
          @update:model-value="(v: string) => setSort(v as 'newest' | 'oldest')"
        />
      </div>
    </div>

    <!-- Loading -->
    <RequestListSkeleton v-if="pending" :rows="PER_PAGE" />

    <!-- Error -->
    <div v-else-if="isError" class="state-wrap" data-testid="error-state">
      <StateBlock
        icon="error"
        title="Не удалось загрузить заявки"
        :message="error ?? undefined"
        action-label="Повторить"
        @action="retry"
      />
    </div>

    <!-- Empty (нет записей вообще)  -->
    <div
      v-else-if="isEmpty && !hasActiveCriteria"
      class="state-wrap"
      data-testid="empty-state"
    >
      <StateBlock
        icon="empty"
        title="Заявок пока нет"
        message="Обращения появятся здесь после создания."
      />
    </div>

    <!-- Нет результатов по текущим критериям -->
    <div
      v-else-if="isEmpty && hasActiveCriteria"
      class="state-wrap"
      data-testid="no-results-state"
    >
      <StateBlock
        icon="empty"
        title="Ничего не найдено"
        message="Попробуйте изменить запрос или сбросить фильтры."
        action-label="Сбросить фильтры"
        @action="resetFilters"
      />
    </div>

    <!-- Список -->
    <template v-else>
      <RequestList id="request-list" :requests="requests" data-testid="request-list" />
      <p class="list-meta">Показано {{ requests.length }} из {{ total }} заявок</p>
      <div v-if="totalPages > 1" class="pagination">
        <AppButton
          variant="secondary"
          size="sm"
          :disabled="pending || page <= 1"
          @click.prevent="setPage(page - 1)"
        >← Назад</AppButton>
        <span class="pagination__info">Страница {{ page }} из {{ totalPages }}</span>
        <AppButton
          variant="secondary"
          size="sm"
          :disabled="pending || page >= totalPages"
          @click.prevent="setPage(page + 1)"
        >Вперёд →</AppButton>
      </div>
    </template>
  </section>
</template>

<style scoped>
.requests-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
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
  font-size: 13px;
  color: var(--color-text-muted);
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding-top: var(--space-2);
}
.pagination__info {
  font-size: 13px;
  color: var(--color-text-secondary);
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
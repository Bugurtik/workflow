<script setup lang="ts">
import { api } from '~/utils/api'
import { statusMeta, priorityMeta, mockUser } from '~/data/requests'
import type { WorkRequest } from '~/types'

definePageMeta({ layout: 'default' })

const route = useRoute()
const request = ref<WorkRequest | null>(null)
const status = ref<'loading' | 'success' | 'error'>('loading')

const commentDraft = ref('')
const commentOpen = ref(false)
const sending = ref(false)
const archived = ref(false)

async function load() {
  status.value = 'loading'
  const found = await api.fetchRequest(route.params.id as string)
  if (found) {
    request.value = found
    status.value = 'success'
  } else {
    status.value = 'error'
  }
}

onMounted(load)

async function submitComment() {
  const text = commentDraft.value.trim()
  if (!text || !request.value) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 600))
  request.value.comments.push({
    id: `client-${Date.now()}`,
    author: mockUser.name,
    role: 'operator',
    time: '12:14',
    timeLabel: 'Сегодня, 12:14',
    text
  })
  // keep timeline in sync
  request.value.timeline.push({
    id: `t-${Date.now()}`,
    time: '12:14',
    timeLabel: 'Сегодня, 12:14',
    text: `${mockUser.name.split(' ')[0]} добавила комментарий`
  })
  commentDraft.value = ''
  sending.value = false
  commentOpen.value = false
}

function toggleArchive() {
  archived.value = !archived.value
}

const detail = computed(() => request.value)
</script>

<template>
  <section class="detail-page">
    <nuxt-link v-if="detail" to="/requests" class="back-link">← Все заявки</nuxt-link>

    <template v-if="status === 'loading'">
      <div class="detail-skeleton" aria-label="Загружаем заявку…">
        <span class="sk-l sk-l--title"></span>
        <span class="sk-l sk-l--line"></span>
        <span class="sk-l sk-l--line"></span>
        <span class="sk-l sk-l--block"></span>
      </div>
    </template>

    <StateBlock
      v-else-if="status === 'error'"
      icon="error"
      title="Не удалось загрузить заявку"
      message="Проверьте соединение и повторите загрузку."
      action-label="Повторить"
      @action="load"
    />

    <template v-else-if="detail">
      <div v-if="archived" class="banner">
        Заявка закрыта. Описание доступно только для чтения.
      </div>

      <header class="detail-head">
        <div class="detail-head__main">
          <h1 class="detail-head__title">{{ detail.title }}</h1>
          <p class="detail-head__meta">
            {{ detail.number }} · Создана {{ detail.createdAt }}
          </p>
        </div>
        <div class="detail-head__badges">
          <StatusBadge :status="detail.status" />
          <PriorityBadge :priority="detail.priority" />
        </div>
      </header>

      <div class="detail-grid">
        <div class="detail-main">
          <section class="panel">
            <div class="panel__head">
              <h2 class="panel__title">Описание</h2>
            </div>
            <p class="panel__text">{{ detail.description }}</p>
          </section>

          <section class="panel">
            <div class="panel__head">
              <h2 class="panel__title">История обращения</h2>
            </div>
            <RequestTimeline :events="detail.timeline" />
          </section>

          <section class="panel">
            <div class="panel__head">
              <h2 class="panel__title">Комментарии · {{ detail.comments.length }}</h2>
            </div>
            <CommentList :comments="detail.comments" />
            <div class="comment-form">
              <button v-if="!commentOpen" type="button" class="comment-form__toggle" @click="commentOpen = true">
                Добавить комментарий…
              </button>
              <form
                v-else
                class="comment-form__box"
                @submit.prevent="submitComment"
              >
                <textarea
                  v-model="commentDraft"
                  class="comment-form__field"
                  rows="3"
                  placeholder="Напишите комментарий…"
                  :disabled="sending"
                  aria-label="Текст комментария"
                ></textarea>
                <div class="comment-form__actions">
                  <AppButton variant="ghost" size="sm" type="button" @click="commentOpen = false">Отмена</AppButton>
                  <AppButton variant="primary" size="sm" type="submit" :disabled="sending || !commentDraft.trim()">
                    {{ sending ? 'Отправляю…' : 'Отправить' }}
                  </AppButton>
                </div>
              </form>
            </div>
          </section>
        </div>

        <aside class="detail-aside">
          <section class="panel">
            <h2 class="panel__title">Параметры заявки</h2>
            <dl class="params">
              <div class="params__row">
                <dt>Категория</dt>
                <dd>{{ detail.category }}</dd>
              </div>
              <div class="params__row">
                <dt>Приоритет</dt>
                <dd><PriorityBadge :priority="detail.priority" /></dd>
              </div>
              <div class="params__row">
                <dt>Исполнитель</dt>
                <dd>{{ detail.executor }}</dd>
              </div>
              <div class="params__row">
                <dt>Срок решения</dt>
                <dd><span class="params__sla">{{ detail.slaDue }}</span></dd>
              </div>
            </dl>
          </section>

          <section class="panel panel--actions">
            <AppButton variant="secondary" block @click="toggleArchive" :disabled="archived">
              {{ archived ? 'Вернуть в работу' : 'Закрыть заявку' }}
            </AppButton>
          </section>
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}
.back-link {
  font-size: 14px;
  color: var(--color-text-secondary);
}
.back-link:hover {
  color: var(--color-accent);
}
.detail-head {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.detail-head__title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.3;
}
.detail-head__meta {
  margin-top: 6px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
.detail-head__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.detail-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.detail-main {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
}
.detail-aside {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.panel {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-l);
  padding: var(--space-5);
}
.panel__head {
  margin-bottom: var(--space-4);
}
.panel__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
}
.panel__text {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.6;
}
.panel--actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.params {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.params__row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.params__row dt {
  font-size: 12px;
  color: var(--color-text-muted);
  font-weight: 600;
}
.params__row dd {
  margin: 0;
  font-size: 14px;
  color: var(--color-text);
}
.params__sla {
  color: var(--color-accent-soft);
}
.comment-form {
  margin-top: var(--space-5);
  padding-top: var(--space-5);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.comment-form__toggle {
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 13px;
  padding: 0;
}
.comment-form__toggle:hover {
  color: var(--color-accent);
}
.comment-form__box {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.comment-form__field {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-m);
  background: var(--color-panel);
  color: var(--color-text);
  font-family: inherit;
  font-size: 14px;
  resize: vertical;
}
.comment-form__field:focus-visible {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(143, 133, 255, 0.2);
}
.comment-form__field:disabled {
  opacity: 0.5;
}
.comment-form__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
}
.banner {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-m);
  background: rgba(128, 225, 179, 0.1);
  border: 1px solid rgba(128, 225, 179, 0.25);
  color: var(--color-success);
  font-size: 14px;
}
.detail-skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.sk-l {
  display: block;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.12), rgba(255,255,255,0.06));
  background-size: 200% 100%;
  animation: shimmer 1.3s infinite;
}
.sk-l--title { width: 55%; height: 30px; }
.sk-l--line { width: 85%; height: 16px; }
.sk-l--block { width: 100%; height: 160px; }
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@media (min-width: 768px) {
  .detail-head {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}
@media (min-width: 1024px) {
  .detail-grid {
    display: grid;
    grid-template-columns: 1fr 300px;
    align-items: start;
  }
}
</style>
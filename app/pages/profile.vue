<script setup lang="ts">
import { mockUser } from '~/data/requests'
import type { Density } from '~/composables/useRequests'

definePageMeta({ layout: 'default' })

const user = reactive({ name: mockUser.name, email: mockUser.email, role: mockUser.role })
const density = ref<Density>('comfortable')
const notifications = ref(true)
const compactMode = computed(() => density.value === 'compact')

function toggleDensity() {
  density.value = density.value === 'comfortable' ? 'compact' : 'comfortable'
}
</script>

<template>
  <section class="profile">
    <header class="page-head">
      <h1 class="page-head__title">Профиль</h1>
      <p class="page-head__subtitle">Ваши данные и настройки интерфейса</p>
    </header>

    <div class="profile__grid">
      <section class="panel">
        <h2 class="panel__title">Данные профиля</h2>
        <div class="profile__identity">
          <Avatar :name="user.name" :size="64" />
          <span class="profile__identity-name">{{ user.name }}</span>
          <span class="profile__identity-role">Роль: {{ user.role }}</span>
        </div>
        <dl class="params">
          <div class="params__row">
            <dt>Имя</dt>
            <dd>{{ user.name }}</dd>
          </div>
          <div class="params__row">
            <dt>Почта</dt>
            <dd>{{ user.email }}</dd>
          </div>
          <div class="params__row">
            <dt>Роль</dt>
            <dd>{{ user.role }}</dd>
          </div>
        </dl>
      </section>

      <section class="panel">
        <h2 class="panel__title">Настройки интерфейса</h2>
        <div class="setting">
          <div class="setting__text">
            <span class="setting__label">Плотность списка</span>
            <span class="setting__hint">Компактный режим для заявок</span>
          </div>
          <button
            type="button"
            class="switch"
            :class="{ 'switch--on': compactMode }"
            role="switch"
            :aria-checked="compactMode"
            :aria-label="density === 'compact' ? 'Компактная плотность' : 'Обычная плотность'"
            @click="toggleDensity"
          >
            <span class="switch__thumb"></span>
          </button>
        </div>
        <div class="setting">
          <div class="setting__text">
            <span class="setting__label">Уведомления</span>
            <span class="setting__hint">Назначения и приближение срока</span>
          </div>
          <button
            type="button"
            class="switch"
            :class="{ 'switch--on': notifications }"
            role="switch"
            :aria-checked="notifications"
            aria-label="Уведомления"
            @click="notifications = !notifications"
          >
            <span class="switch__thumb"></span>
          </button>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.profile {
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
.profile__grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.panel {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-l);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.panel__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
}
.profile__identity {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}
.profile__identity-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
}
.profile__identity-role {
  font-size: 13px;
  color: var(--color-text-secondary);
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
.setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.setting:first-of-type {
  border-top: none;
}
.setting__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.setting__label {
  font-size: 14px;
  color: var(--color-text);
}
.setting__hint {
  font-size: 12px;
  color: var(--color-text-muted);
}
.switch {
  position: relative;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  transition: background 0.15s;
}
.switch__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s;
}
.switch--on {
  background: linear-gradient(135deg, var(--color-primary-from), var(--color-primary-to));
}
.switch--on .switch__thumb {
  transform: translateX(20px);
}
.switch:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (min-width: 900px) {
  .profile__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}
</style>
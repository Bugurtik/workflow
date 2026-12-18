<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <div class="error-page__card">
      <p class="error-page__code">{{ error.statusCode || 404 }}</p>
      <h1 class="error-page__title">
        {{ error.statusCode === 403 ? 'Нет доступа' : error.statusCode === 404 ? 'Страница не найдена' : 'Ошибка' }}
      </h1>
      <p class="error-page__message">
        {{
          error.statusCode === 404
            ? 'Проверьте адрес или вернитесь к заявкам.'
            : error.statusCode === 403
              ? 'Эта страница недоступна вашей роли.'
              : error.message || 'Что-то пошло не так.'
        }}
      </p>
      <AppButton variant="primary" @click="goHome">На главную</AppButton>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: var(--space-6);
}
.error-page__card {
  width: 100%;
  max-width: 420px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-10) var(--space-6);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-l);
}
.error-page__code {
  margin: 0;
  font-size: 72px;
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, var(--color-primary-from), var(--color-primary-to));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.error-page__title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
}
.error-page__message {
  margin: 0 0 var(--space-2);
  font-size: 14px;
  color: var(--color-text-secondary);
}
</style>
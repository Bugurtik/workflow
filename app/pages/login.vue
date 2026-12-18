<script setup lang="ts">
definePageMeta({ layout: 'public' })

const email = ref('')
const password = ref('')
const error = ref('')
const submitting = ref(false)

async function submit() {
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Введите логин и пароль'
    return
  }
  submitting.value = true
  await new Promise((r) => setTimeout(r, 700))
  submitting.value = false
  await navigateTo('/dashboard')
}
</script>

<template>
  <div class="login">
    <div class="login__card">
      <h1 class="login__title">С возвращением</h1>
      <p class="login__subtitle">Войдите для работы с заявками</p>

      <form class="login__form" @submit.prevent="submit" novalidate>
        <label class="field">
          <span class="field__label">Электронная почта</span>
          <input
            v-model="email"
            type="email"
            class="field__input"
            placeholder="name@company.ru"
            autocomplete="email"
            required
          />
        </label>
        <label class="field">
          <span class="field__label">Пароль</span>
          <input
            v-model="password"
            type="password"
            class="field__input"
            placeholder="••••••••"
            autocomplete="current-password"
            required
          />
        </label>

        <p v-if="error" class="login__error">{{ error }}</p>

        <AppButton type="submit" block :disabled="submitting" class="login__submit">
          {{ submitting ? 'Входим…' : 'Войти' }}
        </AppButton>
      </form>

      <p class="login__footer">
        Нет аккаунта? <a href="#" class="login__link">Зарегистрироваться</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.login {
  min-height: calc(100vh - var(--topbar-h) - 200px);
  display: grid;
  place-items: center;
  padding: var(--space-8) var(--space-4);
}
.login__card {
  width: 100%;
  max-width: 420px;
  padding: var(--space-8);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-l);
}
.login__title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text);
}
.login__subtitle {
  margin-top: 4px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
.login__form {
  margin-top: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.field__label {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
}
.field__input {
  padding: 11px 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-m);
  background: var(--color-panel);
  color: var(--color-text);
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.15s, background 0.15s;
}
.field__input::placeholder {
  color: var(--color-text-muted);
}
.field__input:hover {
  border-color: rgba(255, 255, 255, 0.2);
}
.field__input:focus-visible {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(143, 133, 255, 0.2);
}
.login__submit {
  margin-top: var(--space-2);
}
.login__error {
  margin: 0;
  color: var(--color-danger);
  font-size: 13px;
}
.login__footer {
  margin-top: var(--space-5);
  text-align: center;
  font-size: 13px;
  color: var(--color-text-secondary);
}
.login__link {
  color: var(--color-accent);
}
.login__link:hover {
  color: var(--color-accent-soft);
}
</style>
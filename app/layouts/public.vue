<script setup lang="ts">
const route = useRoute()
const publicNav = [
  { label: 'Главная', to: '/' },
  { label: 'Статьи', to: '/' },
  { label: 'Помощь', to: '/' },
  { label: 'FAQ', to: '/' }
]
function isActive(to: string) {
  return route.path === to
}
</script>

<template>
  <div class="public-shell">
    <header class="public-header">
      <div class="container public-header__inner">
        <NuxtLink to="/" class="brand">
          <span class="brand__logo">W</span>
          <span class="brand__name">WorkFlow</span>
        </NuxtLink>
        <nav class="public-nav" aria-label="Публичная навигация">
          <NuxtLink
            v-for="item in publicNav"
            :key="item.label"
            :to="item.to"
            class="public-nav__link"
            :class="{ 'public-nav__link--active': isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
        <div class="public-header__actions">
          <NuxtLink to="/login" class="public-nav__link">Войти</NuxtLink>
        </div>
      </div>
    </header>

    <main class="public-main">
      <slot />
    </main>

    <footer class="public-footer">
      <div class="container public-footer__inner">
        <span class="public-footer__brand">WorkFlow © 2026</span>
        <nav class="public-footer__nav" aria-label="Служебные ссылки">
          <NuxtLink to="/" class="public-footer__link">Помощь</NuxtLink>
          <span class="public-footer__sep" aria-hidden="true">·</span>
          <NuxtLink to="/" class="public-footer__link">FAQ</NuxtLink>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.public-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.public-header {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(23, 20, 58, 0.8);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.public-header__inner {
  height: var(--topbar-h);
  display: flex;
  align-items: center;
  gap: var(--space-6);
}
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: 700;
  font-size: 18px;
  color: var(--color-text);
}
.brand__logo {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--color-primary-from), var(--color-primary-to));
  color: #fff;
  font-size: 15px;
}
.public-nav {
  display: none;
  gap: var(--space-1);
}
.public-footer__interior {
  display: none;
}
.public-nav__link {
  padding: 8px 12px;
  border-radius: var(--radius-m);
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.public-nav__link:hover {
  background: var(--color-panel-hover);
  color: var(--color-text);
}
.public-nav__link--active {
  color: var(--color-text);
  background: var(--color-panel-active);
}
.public-header__actions {
  margin-left: auto;
  display: flex;
  gap: var(--space-2);
}
.public-main {
  flex: 1;
}
.public-footer {
  background: var(--color-footer);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: var(--space-8) 0;
}
.public-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  text-align: center;
}
.public-footer__brand {
  font-size: 13px;
  color: var(--color-text-muted);
}
.public-footer__nav {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.public-footer__link {
  font-size: 13px;
  color: var(--color-text-secondary);
}
.public-footer__link:hover {
  color: var(--color-text);
}
.public-footer__sep {
  color: var(--color-text-muted);
}

@media (min-width: 768px) {
  .public-nav {
    display: flex;
  }
  .public-footer__inner {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}
</style>
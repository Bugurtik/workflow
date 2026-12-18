<script setup lang="ts">
import type { Component } from 'vue'
import DashboardIcon from '~/components/icons/IconDashboard.vue'
import RequestsIcon from '~/components/icons/IconRequests.vue'
import UserIcon from '~/components/icons/IconUser.vue'
import { mockUser } from '~/data/requests'

const route = useRoute()
const mobileOpen = ref(false)

const nav = [
  { label: 'Обзор', to: '/dashboard', icon: 'dashboard' },
  { label: 'Заявки', to: '/requests', icon: 'requests' },
  { label: 'Профиль', to: '/profile', icon: 'user' }
]

const icons: Record<string, Component> = {
  dashboard: DashboardIcon,
  requests: RequestsIcon,
  user: UserIcon
}

function isActive(to: string) {
  if (to === '/requests') return route.path.startsWith('/requests')
  return route.path === to
}

function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <button
        class="icon-btn topbar__burger"
        aria-label="Открыть меню"
        @click="mobileOpen = !mobileOpen"
      >
        <IconMenu />
      </button>
      <NuxtLink to="/dashboard" class="brand">
        <span class="brand__logo">W</span>
        <span class="brand__name">WorkFlow</span>
      </NuxtLink>
      <div class="topbar__actions">
        <button class="icon-btn" aria-label="Уведомления">
          <IconBell /><span class="topbar__dot" aria-hidden="true"></span>
        </button>
        <NuxtLink to="/profile" class="topbar__user" aria-label="Профиль">
          <Avatar :name="mockUser.initials" :size="32" />
        </NuxtLink>
      </div>
    </header>

    <!-- Mobile overlay -->
    <div v-if="mobileOpen" class="sidebar-overlay" @click="closeMobile"></div>

    <aside class="sidebar" :class="{ 'sidebar--open': mobileOpen }">
      <nav class="sidebar__nav" aria-label="Основная навигация">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="sidebar__link"
          :class="{ 'sidebar__link--active': isActive(item.to) }"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          @click="closeMobile"
        >
          <component :is="icons[item.icon]" class="sidebar__icon" />
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>
      <div class="sidebar__user">
        <Avatar :name="mockUser.initials" :size="36" />
        <div class="sidebar__user-meta">
          <span class="sidebar__user-name">{{ mockUser.name }}</span>
          <span class="sidebar__user-role">Роль: {{ mockUser.role }}</span>
        </div>
      </div>
    </aside>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  height: var(--topbar-h);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 0 var(--space-4);
  background: rgba(35, 32, 77, 0.85);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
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
  font-weight: 700;
}
.topbar__actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.topbar__dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-danger);
}
.topbar__burger {
  display: inline-flex;
}
.icon-btn {
  position: relative;
  width: 38px;
  height: 38px;
  display: inline-grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: var(--radius-m);
  background: transparent;
  color: var(--color-text-secondary);
  transition: background 0.15s, color 0.15s;
}
.icon-btn:hover {
  background: rgba(139, 143, 220, 0.12);
  color: var(--color-text);
}
.icon-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: transparent;
}

.sidebar {
  position: fixed;
  top: var(--topbar-h);
  bottom: 0;
  left: 0;
  width: var(--sidebar-w);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: var(--space-6) var(--space-4);
  background: rgba(23, 20, 58, 0.7);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  transform: translateX(-100%);
  transition: transform 0.25s ease;
  z-index: 40;
}
.sidebar--open {
  transform: translateX(0);
}
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}
.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-3);
  border-radius: var(--radius-m);
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.sidebar__link:hover {
  background: var(--color-panel-hover);
  color: var(--color-text);
}
.sidebar__link--active {
  background: var(--color-panel-active);
  color: var(--color-text);
}
.sidebar__icon {
  width: 19px;
  height: 19px;
}
.sidebar__user {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-m);
  background: rgba(255, 255, 255, 0.03);
}
.sidebar__user-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}
.sidebar__user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}
.sidebar__user-role {
  font-size: 12px;
  color: var(--color-text-muted);
}
.sidebar-overlay {
  position: fixed;
  inset: 0;
  z-index: 35;
  background: rgba(10, 8, 28, 0.5);
}

.content {
  min-height: 100vh;
  padding: var(--space-6) var(--space-4) var(--space-10);
}
.content :deep(.container) {
  max-width: var(--content-max);
  margin: 0 auto;
}
.content :deep(> section),
.content :deep(> div) {
  max-width: var(--content-max);
  margin: 0 auto;
}

@media (min-width: 768px) {
  .topbar__burger {
    display: none;
  }
  .sidebar {
    transform: none;
  }
  .content {
    margin-left: var(--sidebar-w);
    padding: var(--space-8) var(--space-6);
  }
}

@media (min-width: 1280px) {
  .content {
    padding: var(--space-8);
  }
}
</style>
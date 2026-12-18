<script setup lang="ts">
import IconInboxEmpty from './icons/IconInboxEmpty.vue'
import IconAlert from './icons/IconAlert.vue'
import IconInfo from './icons/IconInfo.vue'

withDefaults(defineProps<{
  title: string
  message?: string
  icon?: 'empty' | 'error' | 'info'
  actionLabel?: string
  testId?: string
}>(), { icon: 'info', actionLabel: '' })

const emit = defineEmits<{ action: [] }>()

const iconComponents = {
  empty: IconInboxEmpty,
  error: IconAlert,
  info: IconInfo
}
</script>

<template>
  <div class="state-block" :data-testid="testId">
    <div class="state-block__icon">
      <component :is="iconComponents[icon]" :size="28" />
    </div>
    <h3 class="state-block__title">{{ title }}</h3>
    <p v-if="message" class="state-block__message">{{ message }}</p>
    <AppButton v-if="actionLabel" variant="secondary" size="sm" class="state-block__action" @click="emit('action')">
      {{ actionLabel }}
    </AppButton>
  </div>
</template>

<style scoped>
.state-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--space-2);
  padding: var(--space-10) var(--space-4);
}
.state-block__icon {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-l);
  color: var(--color-text-muted);
  background: rgba(139, 143, 220, 0.1);
  margin-bottom: var(--space-2);
}
.state-block__icon :deep(svg) {
  color: var(--color-accent);
}
.state-block--error .state-block__icon :deep(svg) {
  color: var(--color-danger);
}
.state-block__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text);
}
.state-block__message {
  max-width: 360px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
.state-block__action {
  margin-top: var(--space-3);
}
</style>
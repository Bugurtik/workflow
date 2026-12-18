<script setup lang="ts">
const props = withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'ghost'; size?: 'md' | 'sm'; disabled?: boolean; block?: boolean }>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  block: false
})

const emit = defineEmits<{ click: [e: MouseEvent] }>()

function onClick(e: MouseEvent) {
  if (props.disabled) return
  emit('click', e)
}
</script>

<template>
  <button
    class="wf-button"
    :class="[`wf-button--${variant}`, `wf-button--${size}`, { 'wf-button--block': block }]"
    :disabled="disabled"
    type="button"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.wf-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: none;
  border-radius: var(--radius-m);
  font-weight: 600;
  font-family: inherit;
  line-height: 1;
  transition: background 0.15s, box-shadow 0.15s, transform 0.05s, opacity 0.15s;
}
.wf-button--md {
  padding: 11px 18px;
  font-size: 14px;
}
.wf-button--sm {
  padding: 8px 14px;
  font-size: 13px;
}
.wf-button--block {
  width: 100%;
}
.wf-button--primary {
  color: #fff;
  background: linear-gradient(135deg, var(--color-primary-from), var(--color-primary-to));
}
.wf-button--primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #7a72ff, #d15bb9);
  box-shadow: 0 6px 20px rgba(99, 91, 255, 0.35);
}
.wf-button--primary:active:not(:disabled) {
  transform: translateY(1px);
}
.wf-button--secondary {
  color: var(--color-text);
  background: var(--color-panel);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.wf-button--secondary:hover:not(:disabled) {
  background: var(--color-panel-hover);
}
.wf-button--secondary:active:not(:disabled) {
  transform: translateY(1px);
}
.wf-button--ghost {
  color: var(--color-text-secondary);
  background: transparent;
}
.wf-button--ghost:hover:not(:disabled) {
  background: rgba(139, 143, 220, 0.1);
  color: var(--color-text);
}
.wf-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
</style>
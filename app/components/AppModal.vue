<script setup lang="ts">
const props = defineProps<{ open: boolean; title: string; description?: string }>()
const emit = defineEmits<{ close: [] }>()
const panelEl = ref<HTMLElement | null>(null)

function close() {
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    close()
    return
  }
  if (e.key === 'Tab') {
    const focusables = panelEl.value?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    if (!focusables || focusables.length === 0) return
    const first = focusables[0]!
    const last = focusables[focusables.length - 1]!
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.open,
  (v) => {
    if (v) {
      document.body.style.overflow = 'hidden'
      nextTick(() => panelEl.value?.querySelector<HTMLElement>('button, input, [href]')?.focus())
    } else {
      document.body.style.overflow = ''
    }
  }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      @keydown="onKeydown"
      @click.self="close"
    >
      <div class="modal__panel" ref="panelEl">
        <div class="modal__head">
          <div>
            <h3 id="modal-title" class="modal__title">{{ title }}</h3>
            <p v-if="description" id="modal-desc" class="modal__desc">{{ description }}</p>
          </div>
          <button class="modal__close icon-btn" type="button" aria-label="Закрыть окно" @click="close">
            <IconX />
          </button>
        </div>
        <div class="modal__body">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background: rgba(10, 8, 28, 0.6);
  backdrop-filter: blur(4px);
}
.modal__panel {
  width: 100%;
  max-width: 520px;
  max-height: 85vh;
  overflow-y: auto;
  background: var(--color-panel);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-2);
}
.modal__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-6);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.modal__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
}
.modal__desc {
  margin-top: 4px;
  font-size: 13px;
  color: var(--color-text-secondary);
}
.modal__close {
  flex-shrink: 0;
}
.modal__body {
  padding: var(--space-5) var(--space-6);
}
</style>
<script setup lang="ts">
export interface FilterOption<V extends string> {
  value: V
  label: string
}

const props = withDefaults(
  defineProps<{ id: string; label: string; modelValue: string; options: FilterOption<string>[]; allLabel?: string }>(),
  { allLabel: 'Все' }
)
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const listEl = ref<HTMLElement | null>(null)
const listId = `list-${props.id}`

const selected = computed(() => {
  const opt = props.options.find((o) => o.value === props.modelValue)
  return opt ? opt.label : props.allLabel
})

function toggle() {
  open.value = !open.value
}

function select(value: string) {
  emit('update:modelValue', value)
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    open.value = false
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target === root.value?.querySelector('button') && !open.value) {
    toggle()
  }
  if (open.value && e.key === 'Enter') {
    const items = root.value?.querySelectorAll('[role="option"]') ?? []
    const focused = document.activeElement
    const idx = Array.from(items).indexOf(focused as Element)
    if (idx >= 0 && focused instanceof HTMLElement) {
      focused.click()
    }
  }
}

watch(open, (v) => {
  if (v) {
    nextTick(() => {
      const items = listEl.value?.querySelectorAll('[role="option"]') ?? []
      const currentIdx = props.options.findIndex((o) => o.value === props.modelValue)
      const target = items[currentIdx] as HTMLElement | undefined
      ;(target ?? (items[0] as HTMLElement))?.focus()
    })
  }
})

function onBlur(e: FocusEvent) {
  if (root.value && !root.value.contains(e.relatedTarget as Node)) {
    open.value = false
  }
}
</script>

<template>
  <div ref="root" class="filter" @keydown="onKeydown" @blur="onBlur">
    <button
      id="filter-trigger"
      class="filter__trigger"
      type="button"
      :aria-haspopup="true"
      :aria-expanded="open"
      :aria-controls="listId"
      @click="toggle"
    >
      <span class="filter__label">{{ label }}</span>
      <IconChevronDown class="filter__chev" :class="{ 'filter__chev--open': open }" aria-hidden="true" />
    </button>
    <Transition name="filter-pop">
      <ul v-if="open" :id="listId" ref="listEl" class="filter__menu" role="listbox" :aria-label="label">
        <li>
          <button type="button" role="option" :aria-selected="modelValue === 'all'" @click="select('all')">
            <span>{{ allLabel }}</span>
            <span v-if="modelValue === 'all'" class="filter__check" aria-hidden="true">✓</span>
          </button>
        </li>
        <li v-for="opt in options" :key="opt.value">
          <button
            type="button"
            role="option"
            :aria-selected="modelValue === opt.value"
            @keydown.enter.prevent="select(opt.value)"
            @click="select(opt.value)"
          >
            <span>{{ opt.label }}</span>
            <span v-if="modelValue === opt.value" class="filter__check" aria-hidden="true">✓</span>
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.filter {
  position: relative;
  display: inline-block;
}
.filter__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-m);
  background: var(--color-panel);
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.filter__trigger:hover {
  background: var(--color-panel-hover);
  color: var(--color-text);
}
.filter__trigger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
.filter__label {
  color: var(--color-text);
}
.filter__chev {
  width: 14px;
  height: 14px;
  transition: transform 0.15s;
}
.filter__chev--open {
  transform: rotate(180deg);
}
.filter__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 50;
  min-width: 180px;
  margin: 0;
  padding: var(--space-1);
  list-style: none;
  background: var(--color-panel);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-2);
}
.filter__menu button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 8px 10px;
  border: none;
  border-radius: var(--radius-s);
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 13px;
  text-align: left;
  transition: background 0.12s, color 0.12s;
}
.filter__menu button:hover,
.filter__menu button:focus-visible {
  background: var(--color-panel-hover);
  color: var(--color-text);
  outline: none;
}
.filter__menu button[aria-selected='true'] {
  color: var(--color-text);
  font-weight: 600;
}
.filter__check {
  color: var(--color-accent);
  font-size: 12px;
}

.filter-pop-enter-active,
.filter-pop-leave-active {
  transition: opacity 0.12s, transform 0.12s;
}
.filter-pop-enter-from,
.filter-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
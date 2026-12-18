<script setup lang="ts">
withDefaults(defineProps<{ rows?: number }>(), { rows: 5 })
</script>

<template>
  <div class="skeleton-list" data-testid="request-skeleton" aria-label="Загружаем заявки…">
    <div
      v-for="i in rows"
      :key="i"
      class="skeleton-row"
      :style="{ animationDelay: (i * 0.08) + 's' }"
      aria-hidden="true"
    >
      <span class="sk sk--num"></span>
      <span class="sk sk--title"></span>
      <span class="sk sk--client"></span>
      <span class="sk sk--badge"></span>
    </div>
  </div>
</template>

<style scoped>
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.skeleton-row {
  display: grid;
  grid-template-columns: 60px 1.4fr 1fr 120px;
  gap: var(--space-4);
  align-items: center;
  padding: var(--space-4);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-m);
}
.sk {
  display: block;
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06));
  background-size: 200% 100%;
  animation: shimmer 1.3s infinite;
}
.sk--num {
  width: 44px;
}
.sk--title {
  width: 80%;
  height: 16px;
}
.sk--client {
  width: 65%;
}
.sk--badge {
  width: 84px;
  height: 22px;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@media (max-width: 899px) {
  .skeleton-row {
    grid-template-columns: 60px 1fr 90px;
  }
  .sk--client {
    display: none;
  }
}
</style>
<script setup lang="ts">
import type { RequestComment } from '~/types'

defineProps<{ comments: RequestComment[] }>()
</script>

<template>
  <ul class="comment-list">
    <li v-for="comment in comments" :key="comment.id" class="comment">
      <Avatar :name="comment.author" :size="34" />
      <div class="comment__body">
        <div class="comment__head">
          <span class="comment__author">{{ comment.author }}</span>
          <span class="comment__time">{{ comment.time }}</span>
        </div>
        <p class="comment__text">{{ comment.text }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.comment-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.comment {
  display: flex;
  gap: var(--space-3);
}
.comment__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-m);
  padding: var(--space-3) var(--space-4);
  flex: 1;
}
.comment__head {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
}
.comment__author {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}
.comment__time {
  font-size: 12px;
  color: var(--color-text-muted);
}
.comment__text {
  margin: 0;
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
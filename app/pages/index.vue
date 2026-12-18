<script setup lang="ts">
definePageMeta({ layout: 'public' })

const steps = [
  { num: '01', title: 'Создайте заявку', desc: 'Опишите проблему — оператор назначит исполнителя.' },
  { num: '02', title: 'Назначьте исполнителя', desc: 'Система направит обращение ответственному сотруднику.' },
  { num: '03', title: 'Подтвердите решение', desc: 'Отслеживайте статус и подтверждайте результат.' }
]

const features = [
  { title: 'Все обращения рядом', desc: 'Статусы, приоритеты и история общения.' },
  { title: 'Понятная ответственность', desc: 'У каждой заявки есть исполнитель.' },
  { title: 'Контроль сроков', desc: 'Сроки реакции и решения всегда видны.' }
]
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero__inner">
        <div class="hero__content">
          <p class="hero__eyebrow">ЗАЯВКИ · КОМАНДА · РЕЗУЛЬТАТ</p>
          <h1 class="hero__title">Поддержка, в которой ничего не теряется</h1>
          <p class="hero__subtitle">
            WorkFlow собирает все обращения команды в одном месте: понятные статусы,
            назначенные исполнители и контролируемые сроки.
          </p>
          <div class="hero__actions">
            <NuxtLink to="/login" class="hero__cta">Начать работу</NuxtLink>
            <NuxtLink to="/dashboard" class="hero__ghost">Демо</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Workflow steps -->
    <section class="section">
      <div class="container">
        <div class="steps">
          <div v-for="step in steps" :key="step.num" class="step">
            <span class="step__num">{{ step.num }}</span>
            <h3 class="step__title">{{ step.title }}</h3>
            <p class="step__desc">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section section--features">
      <div class="container">
        <header class="section__head">
          <h2 class="section__title">Одна система для всей команды</h2>
        </header>
        <div class="features">
          <div v-for="f in features" :key="f.title" class="feature">
            <h3 class="feature__title">{{ f.title }}</h3>
            <p class="feature__desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
}
.hero {
  padding: var(--space-10) var(--space-4) var(--space-8);
}
.hero__inner {
  max-width: 720px;
  margin: 0 auto;
}
.hero__eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--color-accent);
  text-transform: uppercase;
}
.hero__title {
  margin-top: var(--space-4);
  font-size: 34px;
  font-weight: 800;
  line-height: 1.15;
  color: var(--color-text);
}
.hero__subtitle {
  margin-top: var(--space-4);
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-secondary);
}
.hero__actions {
  margin-top: var(--space-6);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
.hero__cta {
  padding: 12px 22px;
  border-radius: var(--radius-m);
  background: linear-gradient(135deg, var(--color-primary-from), var(--color-primary-to));
  color: #fff;
  font-weight: 600;
  font-size: 14px;
}
.hero__cta:hover {
  box-shadow: 0 8px 24px rgba(99, 91, 255, 0.4);
}
.hero__ghost {
  padding: 12px 22px;
  border-radius: var(--radius-m);
  background: var(--color-panel);
  color: var(--color-text);
  font-weight: 600;
  font-size: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.hero__ghost:hover {
  background: var(--color-panel-hover);
}

.section {
  padding: var(--space-8) var(--space-4);
}
.section--features {
  background: rgba(255, 255, 255, 0.02);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.section__head {
  margin-bottom: var(--space-6);
}
.section__title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
}
.steps {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.step {
  padding: var(--space-6);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-l);
}
.step__num {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-accent);
  letter-spacing: 0.1em;
}
.step__title {
  margin-top: var(--space-2);
  font-size: 17px;
  font-weight: 700;
  color: var(--color-text);
}
.step__desc {
  margin-top: var(--space-2);
  font-size: 14px;
  color: var(--color-text-secondary);
}
.features {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.feature {
  padding: var(--space-5);
  border-radius: var(--radius-m);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.feature__title {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
}
.feature__desc {
  margin-top: var(--space-1);
  font-size: 14px;
  color: var(--color-text-secondary);
}

@media (min-width: 768px) {
  .hero {
    padding: var(--space-16) var(--space-6);
    padding-top: var(--space-10);
  }
  .hero__title {
    font-size: 46px;
  }
  .steps {
    flex-direction: row;
    gap: var(--space-4);
  }
  .step {
    flex: 1;
  }
  .features {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
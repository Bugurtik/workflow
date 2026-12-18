# WorkFlow — сервисные заявки

Задание №1. UI и компонентное мышление. Проект на **Nuxt 4** (TypeScript, `<script setup lang="ts">`), локальные mock-данные, без backend.

## Возможности

- Layout приложения (sidebar + topbar) и публичный layout
- Страницы: `/` (главная), `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/profile`
- 12 заявок на локальных mock-данных
- Детали заявки: timeline, комментарии, параметры
- Фильтрация по статусу и приоритету + поиск и сортировка
- Переиспользуемые компоненты (RequestCard, RequestList, StatusBadge, PriorityBadge, AppFilter, AppButton, Avatar и др.)
- Loading / empty / error состояния для mock-сценариев
- Навигация с клавиатуры: меню, фильтры (Esc/Enter/стрелки), модальное окно (Esc/Tab)
- Адаптивность 360 / 768 / 1280 px

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
```

## Деплой на GitHub Pages

Сайт опубликован и доступен по адресу:

**https://bugurtik.github.io/workflow/**

Статическая сборка (`npm run generate`) публикуется из ветки **`gh-pages`** (в GitHub Pages источником указана ветка `gh-pages`, путь `/`).

```bash
# пересобрать статику с базовым путём под суб-каталог репозитория
NUXT_APP_BASE_URL=/workflow/ npm run generate
# залить содержимое .output/public в ветку gh-pages
git subtree push --prefix .output/public origin gh-pages --force
```

Для автоматического деплоя по пушу предусмотрен GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) — он активируется токеном с правом `workflow`.

## Структура

```
app/
 ├── components/   # UI и иконки
 ├── layouts/      # default (приложение) и public (публичные)
 ├── pages/        # страницы
 │   ├── index.vue
 │   ├── login.vue
 │   ├── dashboard.vue
 │   ├── requests/ (index.vue, [id].vue)
 │   └── profile.vue
 ├── composables/  # useRequests (состояние, фильтры, поиск, сортировка)
 ├── data/         # mock-заявки
 ├── types/        # типы
 └── utils/        # мок-API с задержкой
```
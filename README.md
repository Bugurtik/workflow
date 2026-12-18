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

В репозитории уже настроен GitHub Actions workflow (`.github/workflows/deploy-pages.yml`), который собирает статический сайт и публикует его на GitHub Pages.

1. Создай репозиторий на GitHub (например `workflow`).
2. Загрузи код:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
3. В репозитории открой **Settings → Pages**, в разделе **Build and deployment** выбери **Source: GitHub Actions**.
4. После завершения workflow сайт будет доступен по адресу `https://<username>.github.io/<repo>/`.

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
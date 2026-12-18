# WorkFlow — сервисные заявки

Проект на **Nuxt 4** (TypeScript, `<script setup lang="ts">`), данные с реального API.
Задание №2 — реальные данные и API.

## Возможности

- Layout приложения (sidebar + topbar) и публичный layout
- Страницы: `/` (главная), `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/profile`
- 12 заявок, данные приходят с API через `useAsyncData`/`$fetch`
- Серверные эндпоинты: `GET /api/requests`, `/api/users`, `/api/customers`, `/api/categories`
- Поиск, фильтрация, сортировка и пагинация через query-параметры
- Фильтры синхронизированы с URL, состояние восстанавливается по прямой ссылке
- Debounce поиска (без запроса на каждый символ)
- Skeleton loading, empty state и error state (в т.ч. «ничего не найдено»)
- Повтор запроса после временной ошибки, понятные сообщения для HTTP 429 и 500
- Устойчивость к отсутствующим необязательным полям (например, «Не назначен»)
- Единая точка преобразования данных — нормалайзеры в `utils/normalize.ts`, без `any` в API-моделях
- Адаптивность 360 / 768 / 1280 px

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000 (Nitro API работает)
```

## API

Серверные маршруты (Nuxt 4 Nitro) в `server/api`:

- `GET /api/requests` — список, параметры: `search`, `status`, `priority`, `sort`, `page`, `perPage`
- `GET /api/requests/:id` — карточка заявки
- `GET /api/users`, `GET /api/customers`, `GET /api/categories` — справочники

Данные и логика фильтрации вынесены в общий модуль `shared/`, который
используют и сервер, и клиентский fallback (актуален для статического деплоя,
где Nitro не выполняется).

## Деплой на GitHub Pages

Сайт опубликован и доступен по адресу:

**https://bugurtik.github.io/workflow/**

Статическая сборка (`npm run generate`) публикуется из ветки **`gh-pages`** (в GitHub Pages источником указана ветка `gh-pages`, путь `/`). Во время генерации Nuxt пререндерит страницы на сервере (SSR поднимает Nitro и забирает данные из API), а на самом хостинге клиент с теми же `query`-параметрами обращается к API и использует единый источник данных из `shared/`.

```bash
# пересобрать статику с базовым путём под суб-каталог репозитория
NUXT_APP_BASE_URL=/workflow/ npm run generate
# залить содержимое .output/public в ветку gh-pages
git subtree push --prefix .output/public origin gh-pages --force
```

Для автоматического деплоя предусмотрен GitHub Actions workflow (`.github/workflows/deploy-pages.yml`).

## Структура

```
app/
 ├── components/   # UI и иконки
 ├── composables/  # useRequestsList, useRequestDetail, useDictionaries, useDebounce
 ├── layouts/      # default (приложение) и public (публичные)
 ├── pages/        # страницы (requests/index.vue, requests/[id].vue …)
 ├── types/        # view-модели
 └── utils/        # api (клиентский слой), normalize (нормалайзеры)
server/
 └── api/          # Nitro-эндпоинты requests, users, customers, categories
shared/
 ├── data.ts       # общий источник данных
 ├── query.ts      # единая логика фильтрации/сортировки/пагинации
 └── types.ts      # API-модели (DTO), без any
```
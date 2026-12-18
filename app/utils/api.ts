import type {
  RequestsPageDTO,
  RequestsQuery,
  RequestDTO,
  UserDTO,
  CustomerDTO,
  CategoryDTO,
  RequestStatus,
  RequestPriority
} from '~~/shared/types'
import { queryRequests, allRequests, findRequest } from '~~/shared/query'
import { users as localUsers, customers as localCustomers, categories as localCategories } from '~~/shared/data'

/**
 * Клиентский слой к API. Основной путь — $fetch к /api/* (реальный Nitro).
 * Если сервер API недоступен (например, статический деплой на GitHub Pages,
 * где Nitro не выполняется), прозрачно используется тот же источник данных
 * и та же логика query (shared/query), поэтому поведение не расходится.
 */
export async function fetchRequestsPage(query: RequestsQuery): Promise<RequestsPageDTO> {
  const sanitized: RequestsQuery = {
    search: query.search || undefined,
    status: query.status && query.status !== 'all' ? (query.status as RequestStatus) : undefined,
    priority: query.priority && query.priority !== 'all' ? (query.priority as RequestPriority) : undefined,
    sort: query.sort,
    page: query.page,
    perPage: query.perPage
  }
  return withFallback(
    () => $fetch<RequestsPageDTO>('/api/requests', { query: sanitized }),
    () => queryRequests(allRequests, sanitized)
  )
}

export async function fetchRequestDetail(id: string): Promise<RequestDTO> {
  return withFallback(
    () => $fetch<RequestDTO>(`/api/requests/${id}`),
    () => {
      const found = findRequest(id)
      if (!found) {
        throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Заявка не найдена' })
      }
      return found
    }
  )
}

export async function fetchReferences(): Promise<{ users: UserDTO[]; customers: CustomerDTO[]; categories: CategoryDTO[] }> {
  return withFallback(
    () =>
      Promise.all([
        $fetch<UserDTO[]>('/api/users'),
        $fetch<CustomerDTO[]>('/api/customers'),
        $fetch<CategoryDTO[]>('/api/categories')
      ]).then(([users, customers, categories]) => ({ users, customers, categories })),
    () => ({ users: localUsers, customers: localCustomers, categories: localCategories })
  )
}

/**
 * Пытается получить данные с API; при сетевой/404-ошибке (нет Nitro)
 * возвращает результат fallback-функции на локальных данных.
 */
async function withFallback<T>(apiCall: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await apiCall()
  } catch (err) {
    const status =
      err && typeof err === 'object' && 'statusCode' in err
        ? (err as { statusCode?: unknown }).statusCode
        : undefined
    // На статическом хостинге запрос к /api/* вернёт 404 фигуры (нет сервера).
    // На Nitro 404 — это «нет ресурса», но коллекция/справочники существуют всегда,
    // поэтому по этому статусу безопасно переключиться на локальные данные.
    // Для детали fallback сам выбрасывает 404, если записи правда нет.
    if (status === 404 || status === undefined) {
      return fallback()
    }
    throw err
  }
}
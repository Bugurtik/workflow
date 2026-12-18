// Переиспользуем единую логику фильтрации/пагинации из shared/query.
export { queryRequests } from '~~/shared/query'
import { requests } from '../data/db'

/** Возвращает заявку по id или undefined. */
export function getRequestById(id: string) {
  return requests.find((r) => r.id === id)
}

/** Создаёт 404-ответ Nitro. */
export function notFound(message: string) {
  return createError({ statusCode: 404, statusMessage: 'Not Found', message })
}
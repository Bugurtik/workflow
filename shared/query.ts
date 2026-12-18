import type { RequestDTO, RequestsPageDTO, RequestsQuery } from './types'
import { requests as allRequests } from './data'

/**
 * Применяет поиск, фильтрацию, сортировку и пагинацию к списку заявок.
 * Единая логика для серверного API и клиентского fallback, чтобы
 * поведение не расходилось.
 */
export function queryRequests(list: RequestDTO[], query: RequestsQuery): RequestsPageDTO {
  let result = [...list]

  const search = query.search?.trim().toLowerCase()
  if (search) {
    result = result.filter((r) => [r.title, r.number].some((v) => v.toLowerCase().includes(search)))
  }

  if (query.status && query.status !== 'all') {
    result = result.filter((r) => r.status === query.status)
  }
  if (query.priority && query.priority !== 'all') {
    result = result.filter((r) => r.priority === query.priority)
  }

  result.sort((a, b) => {
    const aTime = Date.parse(a.createdAt)
    const bTime = Date.parse(b.createdAt)
    return query.sort === 'oldest' ? aTime - bTime : bTime - aTime
  })

  const page = clampInt(query.page, 1, 1000)
  const perPage = clampInt(query.perPage, 1, 100)
  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const items = result.slice((page - 1) * perPage, page * perPage)

  return { items, total, page, totalPages, perPage }
}

function clampInt(value: unknown, min: number, max: number): number {
  const n = typeof value === 'string' ? Number.parseInt(value, 10) : Number(value)
  if (!Number.isFinite(n)) return min
  return Math.min(max, Math.max(min, n))
}

function findRequest(id: string): RequestDTO | undefined {
  return allRequests.find((r) => r.id === id)
}

export { allRequests, findRequest }
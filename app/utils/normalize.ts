import type {
  RequestDTO,
  RequestCommentDTO,
  RequestEventDTO,
  UserDTO,
  CustomerDTO,
  CategoryDTO
} from '~~/shared/types'
import type { WorkRequest, RequestComment, RequestEvent } from '~/types'

/**
 * Единая точка преобразования сырых DTO из API в view-модели для UI.
 * Нигде в компонентах/страницах данные API не «достаются» напрямую —
 * только через эти нормалайзеры.
 */

const EMPTY = '—'

/** Форматирует ISO-дату в «5 октября, 09:14». */
export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso || EMPTY
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  const day = d.getDate()
  const month = months[d.getMonth()]
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${day} ${month}, ${hh}:${mm}`
}

/** Форматирует ISO-дату только в «09:14». */
export function formatTime(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso || EMPTY
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export interface Dictionary {
  users: Map<string, UserDTO>
  customers: Map<string, CustomerDTO>
  categories: Map<string, CategoryDTO>
}

function toMaps(
  users: UserDTO[],
  customers: CustomerDTO[],
  categories: CategoryDTO[]
): Dictionary {
  return {
    users: new Map(users.map((u) => [u.id, u])),
    customers: new Map(customers.map((c) => [c.id, c])),
    categories: new Map(categories.map((c) => [c.id, c]))
  }
}

/** Единственная точка построения словаря для резолва имён. */
export function normalizeDictionary(
  users: UserDTO[],
  customers: CustomerDTO[],
  categories: CategoryDTO[]
): Dictionary {
  return toMaps(users, customers, categories)
}

function resolveUser(dict: Dictionary, id: string | null): UserDTO | null {
  if (!id) return null
  return dict.users.get(id) ?? null
}

function executorName(dict: Dictionary, executorId: string | null): string {
  const user = resolveUser(dict, executorId)
  return user?.name ?? 'Не назначен'
}

function clientName(dict: Dictionary, customerId: string): string {
  return dict.customers.get(customerId)?.name ?? EMPTY
}

function categoryName(dict: Dictionary, categoryId: string): string {
  return dict.categories.get(categoryId)?.name ?? EMPTY
}

function normalizeComment(dict: Dictionary, c: RequestCommentDTO): RequestComment {
  const author = resolveUser(dict, c.authorId)
  return {
    id: c.id,
    author: author?.name ?? EMPTY,
    role: author?.role ?? 'client',
    time: formatTime(c.createdAt),
    timeLabel: formatDateTime(c.createdAt),
    text: c.text
  }
}

function normalizeEvent(e: RequestEventDTO): RequestEvent {
  return {
    id: e.id,
    time: formatTime(e.createdAt),
    timeLabel: formatDateTime(e.createdAt),
    text: e.text
  }
}

export function normalizeRequest(dto: RequestDTO, dict: Dictionary): WorkRequest {
  return {
    id: dto.id,
    number: dto.number,
    title: dto.title,
    client: clientName(dict, dto.customerId),
    executor: executorName(dict, dto.executorId),
    status: dto.status,
    priority: dto.priority,
    createdAt: formatDateTime(dto.createdAt),
    category: categoryName(dict, dto.categoryId),
    slaDue: formatDateTime(dto.slaDue),
    description: dto.description ?? '',
    comments: dto.comments.map((c) => normalizeComment(dict, c)),
    timeline: dto.timeline.map(normalizeEvent)
  }
}

export function normalizeRequests(dtos: RequestDTO[], dict: Dictionary): WorkRequest[] {
  return dtos.map((r) => normalizeRequest(r, dict))
}

export function normalizeRequestDetail(dto: RequestDTO, dict: Dictionary): WorkRequest {
  return normalizeRequest(dto, dict)
}
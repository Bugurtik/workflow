// Общие типы API — используются и на сервере (Nitro), и на клиенте.
// Это "сырые" DTO, приходящие с сервера. Без any.

export type RequestStatus =
  | 'new'
  | 'assigned'
  | 'in-progress'
  | 'waiting'
  | 'escalated'
  | 'resolved'
  | 'closed'

export type RequestPriority = 'critical' | 'high' | 'normal' | 'low'

export type UserRole = 'operator' | 'executor' | 'client' | 'admin'
export type CommentRole = 'client' | 'operator' | 'executor' | 'admin'

export interface UserDTO {
  id: string
  name: string
  initials: string
  role: UserRole
  email: string
  active: boolean
}

export interface CustomerDTO {
  id: string
  name: string
}

export interface CategoryDTO {
  id: string
  name: string
  description?: string
}

export interface RequestCommentDTO {
  id: string
  authorId: string
  createdAt: string
  text: string
  sequence: number
}

export interface RequestEventDTO {
  id: string
  createdAt: string
  text: string
}

/** Полная модель заявки (ответ GET /api/requests/:id и элементы списка). */
export interface RequestDTO {
  id: string
  number: string
  title: string
  customerId: string
  creatorId: string
  executorId: string | null
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  categoryId: string
  slaDue: string
  description: string
  comments: RequestCommentDTO[]
  timeline: RequestEventDTO[]
}

/** Параметры списка заявок (GET /api/requests). */
export interface RequestsQuery {
  search?: string
  status?: RequestStatus | 'all'
  priority?: RequestPriority | 'all'
  sort?: 'newest' | 'oldest'
  page?: number
  perPage?: number
}

/** Ответ списка заявок с пагинацией. */
export interface RequestsPageDTO {
  items: RequestDTO[]
  total: number
  page: number
  perPage: number
  totalPages: number
}
import type { RequestStatus, RequestPriority } from '~~/shared/types'

/** View-модель заявки — резолвленные строковые поля для отображения. */
export interface RequestView {
  id: string
  number: string
  title: string
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  slaDue: string
  description: string
  categoryName: string
  clientName: string
  executorName: string
  comments: RequestCommentView[]
  timeline: RequestEventView[]
}

export interface RequestCommentView {
  id: string
  authorName: string
  role: string
  timeLabel: string
  text: string
}

export interface RequestEventView {
  id: string
  timeLabel: string
  text: string
}

/** Прикладная загрузка (JWT, слайс и т.п.) не требуется — mock. */
export interface AppUser {
  id: string
  name: string
  initials: string
  role: string
  email: string
}

export type { RequestStatus, RequestPriority }

/** Метаданные статусов и приоритетов для бейджей. */
export const statusOrder: RequestStatus[] = [
  'new',
  'assigned',
  'in-progress',
  'waiting',
  'escalated',
  'resolved',
  'closed'
]

export const priorityOrder: RequestPriority[] = ['critical', 'high', 'normal', 'low']
import type { RequestStatus, RequestPriority } from '~/types'

export const statusMeta: Record<RequestStatus, { label: string }> = {
  new: { label: 'Новая' },
  assigned: { label: 'Назначена' },
  'in-progress': { label: 'В работе' },
  waiting: { label: 'Ожидание' },
  escalated: { label: 'Эскалирована' },
  resolved: { label: 'Решена' },
  closed: { label: 'Закрыта' }
}

export const priorityMeta: Record<RequestPriority, { label: string }> = {
  critical: { label: 'Критический' },
  high: { label: 'Высокий' },
  normal: { label: 'Обычный' },
  low: { label: 'Низкий' }
}

export const mockUser = {
  id: 'u-bb',
  name: 'Брунгильда Брунгильдовна',
  initials: 'ББ',
  role: 'operator' as const,
  email: 'operator@workflow.ru'
}
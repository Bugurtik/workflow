export type RequestStatus =
  | 'new'
  | 'assigned'
  | 'in-progress'
  | 'waiting'
  | 'escalated'
  | 'resolved'
  | 'closed'

export type RequestPriority = 'critical' | 'high' | 'normal' | 'low'

export interface RequestComment {
  id: string
  author: string
  role: 'client' | 'operator' | 'executor' | 'admin'
  time: string
  timeLabel: string
  text: string
}

export interface RequestEvent {
  id: string
  time: string
  timeLabel: string
  text: string
}

export interface WorkRequest {
  id: string
  number: string
  title: string
  client: string
  executor: string
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  category: string
  slaDue: string
  description: string
  comments: RequestComment[]
  timeline: RequestEvent[]
}

export interface User {
  name: string
  initials: string
  role: 'оператор' | 'исполнитель' | 'клиент' | 'администратор'
  email: string
}
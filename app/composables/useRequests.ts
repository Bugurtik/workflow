import { api } from '~/utils/api'
import type { WorkRequest, RequestStatus, RequestPriority } from '~/types'

export type LoadState = 'idle' | 'loading' | 'success' | 'error'
export type Density = 'comfortable' | 'compact'

interface RequestsState {
  status: LoadState
  list: WorkRequest[]
  error: string | null
  search: string
  statusFilter: RequestStatus | 'all'
  priorityFilter: RequestPriority | 'all'
  sort: 'newest' | 'oldest'
  density: Density
}

const state = reactive<RequestsState>({
  status: 'idle',
  list: [],
  error: null,
  search: '',
  statusFilter: 'all',
  priorityFilter: 'all',
  sort: 'newest',
  density: 'comfortable'
})

export function useRequests() {
  async function load() {
    state.status = 'loading'
    state.error = null
    try {
      state.list = await api.fetchRequests()
      state.status = 'success'
    } catch (err) {
      state.error = err instanceof Error ? err.message : 'Не удалось загрузить заявки'
      state.status = 'error'
    }
  }

  function retry() {
    load()
  }

  const filtered = computed<WorkRequest[]>(() => {
    let result = state.list
    if (state.statusFilter !== 'all') {
      result = result.filter((r) => r.status === state.statusFilter)
    }
    if (state.priorityFilter !== 'all') {
      result = result.filter((r) => r.priority === state.priorityFilter)
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase()
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.number.toLowerCase().includes(q) ||
          r.client.toLowerCase().includes(q) ||
          r.executor.toLowerCase().includes(q)
      )
    }
    return [...result].sort((a, b) => {
      const aTime = createdAtMs(a)
      const bTime = createdAtMs(b)
      return state.sort === 'newest' ? bTime - aTime : aTime - bTime
    })
  })

  return {
    state,
    load,
    retry,
    filtered
  }
}

function createdAtMs(r: WorkRequest): number {
  const first = r.createdAt.split(',')[0]
  const parsed = Date.parse(first ?? '')
  if (!Number.isNaN(parsed)) return parsed
  return 0
}
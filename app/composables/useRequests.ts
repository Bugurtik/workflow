import type { RequestsQuery, RequestStatus, RequestPriority } from '~~/shared/types'
import type { WorkRequest } from '~/types'
import { normalizeRequests, normalizeRequestDetail } from '~/utils/normalize'
import { fetchRequestsPage, fetchRequestDetail } from '~/utils/api'
import { getDictionaries } from './useDictionaries'
import { useDebounce } from './useDebounce'

export type Density = 'comfortable' | 'compact'
export const PER_PAGE = 10

/** Читает строковое query-значение из URL с запасным значением. */
function readQuery(route: ReturnType<typeof useRoute>, key: string): string {
  const v = route.query[key]
  return typeof v === 'string' ? v : ''
}

function clampPage(raw: string | number): number {
  const n = typeof raw === 'string' ? Number.parseInt(raw, 10) : Number(raw)
  return Number.isFinite(n) && n >= 1 ? n : 1
}

export interface RequestsListResult {
  requests: Ref<WorkRequest[]>
  pending: Ref<boolean>
  error: ComputedRef<string | null>
  total: ComputedRef<number>
  page: Ref<number>
  totalPages: ComputedRef<number>
  refresh: () => Promise<void>
  retry: () => Promise<void>

  searchInput: Ref<string>
  status: Ref<RequestStatus | 'all'>
  priority: Ref<RequestPriority | 'all'>
  sort: Ref<'newest' | 'oldest'>

  setStatus: (v: RequestStatus | 'all') => void
  setPriority: (v: RequestPriority | 'all') => void
  setSort: (v: 'newest' | 'oldest') => void
  setPage: (p: number) => void
  resetFilters: () => void
  hasActiveCriteria: ComputedRef<boolean>
}

export interface RequestsListOptions {
  /** Размер страницы (по умолчанию 10). */
  perPage?: number
  /** Синхронизировать фильтры с URL (по умолчанию true). */
  syncUrl?: boolean
}

/**
 * Composable списка заявок: источник истины — URL query-параметры,
 * загрузка через useAsyncData + $fetch к /api/requests, преобразование
 * в view-модели через нормалайзер.
 */
export async function useRequestsList(options: RequestsListOptions = {}): Promise<RequestsListResult> {
  const { perPage = PER_PAGE, syncUrl = true } = options
  const route = useRoute()
  const router = useRouter()

  // Состояние, восстанавливаемое из URL (прямая ссылка).
  const searchInput = ref(readQuery(route, 'search'))
  const status = ref<RequestStatus | 'all'>((readQuery(route, 'status') || 'all') as RequestStatus | 'all')
  const priority = ref<RequestPriority | 'all'>((readQuery(route, 'priority') || 'all') as RequestPriority | 'all')
  const sort = ref<'newest' | 'oldest'>((readQuery(route, 'sort') || 'newest') as 'newest' | 'oldest')
  const page = ref(clampPage(readQuery(route, 'page') || '1'))

  // Debounce поиска.
  const search = useDebounce(searchInput, 350)

  // Ключ критериев (без страницы) — по смене сбрасываем страницу на 1.
  const criteria = computed(() =>
    JSON.stringify([search.value, status.value, priority.value, sort.value])
  )

  watch(criteria, () => {
    if (page.value !== 1) page.value = 1
  })

  // Синхронизация с URL: результат заносим в адресную строку.
  if (syncUrl) {
    watch(
      [search, status, priority, sort, page],
      () => {
        const query: Record<string, string> = {}
        if (search.value) query.search = search.value
        if (status.value !== 'all') query.status = status.value
        if (priority.value !== 'all') query.priority = priority.value
        if (sort.value !== 'newest') query.sort = sort.value
        if (page.value > 1) query.page = String(page.value)
        router.replace({ query })
      },
      { flush: 'post' }
    )
  }

  const buildQuery = (): RequestsQuery => ({
    search: search.value || undefined,
    status: status.value === 'all' ? undefined : status.value,
    priority: priority.value === 'all' ? undefined : priority.value,
    sort: sort.value,
    page: page.value,
    perPage
  })

  const { data, pending, error, refresh } = await useAsyncData(
    'requests-list',
    async () => {
      const [pageDto, dict] = await Promise.all([
        fetchRequestsPage(buildQuery()),
        getDictionaries()
      ])
      return { ...pageDto, list: normalizeRequests(pageDto.items, dict) }
    },
    { watch: [criteria, page] }
  )

  const requests = computed<WorkRequest[]>(() => data.value?.list ?? [])
  const total = computed(() => data.value?.total ?? 0)
  const totalPages = computed(() => data.value?.totalPages ?? 1)

  const errorMessage = computed<string | null>(() => {
    if (!error.value) return null
    return friendlyError(error.value)
  })

  function setStatus(v: RequestStatus | 'all') {
    status.value = v
  }
  function setPriority(v: RequestPriority | 'all') {
    priority.value = v
  }
  function setSort(v: 'newest' | 'oldest') {
    sort.value = v
  }
  function setPage(p: number) {
    page.value = clampPage(String(p))
  }
  function resetFilters() {
    searchInput.value = ''
    status.value = 'all'
    priority.value = 'all'
    sort.value = 'newest'
    page.value = 1
  }

  const hasActiveCriteria = computed(
    () => search.value !== '' || status.value !== 'all' || priority.value !== 'all' || sort.value !== 'newest'
  )

  const retry = async () => {
    await refresh()
  }

  return {
    requests,
    pending,
    error: errorMessage,
    total,
    page,
    totalPages,
    refresh,
    retry,
    searchInput,
    status,
    priority,
    sort,
    setStatus,
    setPriority,
    setSort,
    setPage,
    resetFilters,
    hasActiveCriteria
  }
}

/** Карточка заявки через useAsyncData. */
export async function useRequestDetail(id: string) {
  const { data, pending, error, refresh } = await useAsyncData(
    `request-detail-${id}`,
    async () => {
      const [dto, dict] = await Promise.all([
        fetchRequestDetail(id),
        getDictionaries()
      ])
      return normalizeRequestDetail(dto, dict)
    }
  )

  const errorMessage = computed<string | null>(() => (error.value ? friendlyError(error.value) : null))
  const request = computed<WorkRequest | null>(() => data.value ?? null)

  return { request, pending, error: errorMessage, retry: refresh }
}

export interface DashboardRequestsResult {
  requests: Ref<WorkRequest[]>
  pending: Ref<boolean>
  error: ComputedRef<string | null>
  retry: () => Promise<void>
  kpis: ComputedRef<Array<{ label: string; value: number; hint?: string }>>
  recent: ComputedRef<WorkRequest[]>
}

/** Дашборд: загружает все заявки (одна страница) и считает сводку. */
export async function useDashboardRequests(): Promise<DashboardRequestsResult> {
  const route = useRoute()
  const initialPage = clampPage(readQuery(route, 'page') || '1')
  const page = ref(initialPage)

  const { data, pending, error, refresh } = await useAsyncData('dashboard-requests', async () => {
    const [pageDto, dict] = await Promise.all([
      fetchRequestsPage({ perPage: 100 }),
      getDictionaries()
    ])
    return normalizeRequests(pageDto.items, dict)
  })

  const requests = computed<WorkRequest[]>(() => data.value ?? [])
  const errorMessage = computed<string | null>(() => (error.value ? friendlyError(error.value) : null))

  const kpis = computed(() => [
    { label: 'Новые заявки', value: requests.value.filter((r) => r.status === 'new').length },
    { label: 'Ожидают назначения', value: requests.value.filter((r) => r.status === 'assigned').length },
    { label: 'В работе', value: requests.value.filter((r) => ['in-progress', 'waiting'].includes(r.status)).length },
    { label: 'Решены', value: requests.value.filter((r) => r.status === 'resolved').length },
    { label: 'Критично', value: requests.value.filter((r) => r.priority === 'critical').length, hint: 'За эту неделю' }
  ])

  const recent = computed(() =>
    [...requests.value]
      .sort((a, b) => Number(b.number.replace('#', '')) - Number(a.number.replace('#', '')))
      .slice(0, 5)
  )

  void page

  return { requests, pending, error: errorMessage, retry: refresh, kpis, recent }
}

/** Понятное сообщение об ошибке для HTTP 429 и 500. */
function friendlyError(err: unknown): string {
  const statusCode =
    err && typeof err === 'object' && 'statusCode' in err
      ? (err as { statusCode?: unknown }).statusCode
      : undefined
  const dataErr =
    err && typeof err === 'object' && 'data' in err
      ? (err as { data?: { message?: unknown } }).data?.message
      : undefined

  if (statusCode === 429) {
    return 'Слишком много запросов. Подождите немного и попробуйте ещё раз.'
  }
  if (statusCode === 500 || statusCode === 502 || statusCode === 503 || statusCode === 504) {
    return 'Сервер временно недоступен. Попробуйте ещё раз.'
  }
  if (statusCode === 404) {
    return 'Заявка не найдена. Проверьте, что она ещё существует.'
  }
  return typeof dataErr === 'string' && dataErr
    ? dataErr
    : 'Не удалось загрузить данные. Проверьте соединение.'
}
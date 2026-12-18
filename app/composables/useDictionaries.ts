import type { Dictionary } from '~/utils/normalize'
import { normalizeDictionary } from '~/utils/normalize'
import { fetchReferences } from '~/utils/api'

/**
 * Загружает справочники (пользователи, клиенты, категории) один раз
 * и отдаёт подготовленный Dictionary для нормализации заявок.
 * Кэш на уровне модуля избавляет от повторных запросов между страницами.
 */
let cached: Promise<Dictionary> | null = null

export function buildDictionary(): Promise<Dictionary> {
  return fetchReferences().then(({ users, customers, categories }) =>
    normalizeDictionary(users, customers, categories)
  )
}

export function useDictionaries() {
  if (import.meta.server && cached) {
    cached = null
  }

  const dictionaries = ref<Dictionary | null>(null) as Ref<Dictionary | null>

  async function load(): Promise<Dictionary> {
    if (!cached) {
      cached = buildDictionary()
    }
    const dict = await cached
    dictionaries.value = dict
    return dict
  }

  return { dictionaries, load }
}

/** Короткая форма для сценариев, которым нужен await напрямую. */
export function getDictionaries(): Promise<Dictionary> {
  if (!cached) {
    cached = buildDictionary()
  }
  return cached
}
/**
 * Возвращает ref, отложенно обновляемый из исходного значения.
 * Используется для debounce поиска, чтобы не слать запрос
 * на каждый введённый символ.
 */
export function useDebounce<T>(source: Ref<T>, delayMs = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(source, (value) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delayMs)
  })

  return debounced
}
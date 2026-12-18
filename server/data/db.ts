// Тонкая прослойка: данные вынесены в общий источник shared/data,
// чтобы их разделяли серверный API и клиентский fallback.
export { users, customers, categories, requests } from '~~/shared/data'
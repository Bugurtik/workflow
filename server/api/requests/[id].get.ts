import { requests } from '../../data/db'
import { notFound } from '../../utils/requests'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const request = requests.find((r) => r.id === id)
  if (!request) {
    throw notFound('Заявка не найдена')
  }
  return request
})
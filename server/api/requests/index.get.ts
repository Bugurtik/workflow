import { requests } from '../../data/db'
import { queryRequests } from '../../utils/requests'
import type { RequestsQuery } from '~~/shared/types'

export default defineEventHandler((event) => {
  const query = getQuery(event) as RequestsQuery
  return queryRequests(requests, query)
})
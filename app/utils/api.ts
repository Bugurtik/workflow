import type { WorkRequest } from '../types'
import { mockRequests } from '~/data/requests'

const LATENCY_MIN = 400
const LATENCY_MAX = 900

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

function delay() {
  return wait(LATENCY_MIN + Math.random() * (LATENCY_MAX - LATENCY_MIN))
}

/**
 * Simulated backend client. Returns data after a short delay so UI
 * loading / empty / error states can be demonstrated without a server.
 */
export const api = {
  async fetchRequests(): Promise<WorkRequest[]> {
    await delay()
    return mockRequests.map((r) => ({ ...r, comments: [...r.comments], timeline: [...r.timeline] }))
  },

  async fetchRequest(id: string): Promise<WorkRequest | null> {
    await delay()
    return mockRequests.find((r) => r.id === id) ?? null
  }
}
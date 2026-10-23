import type { Health } from '#shared/schemas/health'

export function useHealth() {
  return useFetch<Health>('/api/health', { key: 'health' })
}

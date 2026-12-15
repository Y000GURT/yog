import { authKeys, authQueries } from '@/entities/auth'
import { useSessionStore } from '@/entities/session'
import type { QueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'

export async function restoreSession(client: QueryClient) {
  try {
    await useSessionStore.getState().refresh()
    await client.fetchQuery(authQueries.me())
  } catch (error) {
    useSessionStore.getState().clearSession()
    client.removeQueries({ queryKey: authKeys.me() })
    if (isAxiosError(error) && error.response?.status === 401) return
    throw error
  }
}

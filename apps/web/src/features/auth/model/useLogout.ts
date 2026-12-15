import { authApi } from '@/entities/auth'
import { useSessionStore } from '@/entities/session'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useLogout() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: authApi.logout,
    networkMode: 'always',
    gcTime: 0,
    onSuccess: () => {
      useSessionStore.getState().clearSession()
      client.clear()
    },
  })
}

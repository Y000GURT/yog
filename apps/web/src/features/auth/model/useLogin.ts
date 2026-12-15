import { authApi, authQueries } from '@/entities/auth'
import { useSessionStore } from '@/entities/session'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useLogin() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: authApi.login,
    networkMode: 'always',
    gcTime: 0,
    onSuccess: ({ accessToken, user }) => {
      client.setQueryData(authQueries.me().queryKey, user)
      useSessionStore.getState().setAccessToken(accessToken)
    },
  })
}

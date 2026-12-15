import { authApi } from '@/entities/auth'
import { useMutation } from '@tanstack/react-query'

export function useRegister() {
  return useMutation({
    mutationFn: authApi.register,
    networkMode: 'always',
    gcTime: 0,
  })
}

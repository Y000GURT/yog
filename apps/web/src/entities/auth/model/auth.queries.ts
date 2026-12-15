import { queryOptions } from '@tanstack/react-query'

import { authApi } from '../api/auth.api'
import { authKeys } from './auth.keys'

export const authQueries = {
  me: () =>
    queryOptions({
      queryKey: authKeys.me(),
      queryFn: authApi.me,
      staleTime: 5 * 60 * 1000,
      retry: false,
      networkMode: 'always',
    }),
}

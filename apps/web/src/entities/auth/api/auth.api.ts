import { api } from '@/shared/api/apiClient'

import type {
  AuthLoginResponse,
  AuthRegisterResponse,
  AuthRequestData,
  UserProfile,
} from '../model/auth.types'

export const authApi = {
  async me() {
    const { data } = await api.get<UserProfile>('/auth/me')
    return data
  },

  async login(credentials: AuthRequestData) {
    const { data } = await api.post<AuthLoginResponse>(
      '/auth/login',
      credentials,
    )
    return data
  },

  async register(credentials: AuthRequestData) {
    const { data } = await api.post<AuthRegisterResponse>(
      '/auth/register',
      credentials,
    )
    return data
  },

  async logout() {
    await api.post('/auth/logout')
  },
}

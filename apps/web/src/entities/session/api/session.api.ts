import { api } from '../../../shared/api/apiClient'

export const sessionApi = {
  async refresh() {
    const { data } = await api.post<{ accessToken: string }>('/auth/refresh')
    return data.accessToken
  },
}

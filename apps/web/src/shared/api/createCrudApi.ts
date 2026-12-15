import type { AxiosRequestConfig } from 'axios'

import { api } from './apiClient'

export function createCrudApi<
  Entity,
  Create,
  Update = Partial<Create>,
  ListResponse = Entity[],
>(resourcePath: string) {
  const path = resourcePath.replace(/\/$/, '')
  const itemPath = (id: string | number) => `${path}/${encodeURIComponent(id)}`

  return {
    async getList(config?: AxiosRequestConfig) {
      const response = await api.get<ListResponse>(path, config)
      return response
    },

    async getOne(id: string | number, config?: AxiosRequestConfig) {
      const response = await api.get<Entity>(itemPath(id), config)
      return response
    },

    async create(data: Create, config?: AxiosRequestConfig) {
      const response = await api.post<Entity>(path, data, config)
      return response
    },

    async update(
      id: string | number,
      data: Update,
      config?: AxiosRequestConfig,
    ) {
      const response = await api.patch<Entity>(itemPath(id), data, config)
      return response
    },

    async remove(id: string | number, config?: AxiosRequestConfig) {
      await api.delete(itemPath(id), config)
    },
  }
}

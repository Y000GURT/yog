import { create } from 'zustand'

import { sessionApi } from '../api/session.api'

interface SessionStore {
  accessToken: string | null
  setAccessToken: (accessToken: string) => void
  clearSession: () => void
  refresh: () => Promise<void>
}

let pendingRefresh: Promise<void> | undefined

export const useSessionStore = create<SessionStore>((set) => ({
  accessToken: null,
  setAccessToken: (accessToken) => set({ accessToken }),
  clearSession: () => set({ accessToken: null }),
  refresh: () => {
    if (pendingRefresh) {
      return pendingRefresh
    }

    pendingRefresh = sessionApi
      .refresh()
      .then((accessToken) => {
        set({ accessToken })
      })
      .finally(() => {
        pendingRefresh = undefined
      })

    return pendingRefresh
  },
}))

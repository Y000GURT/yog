import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './app/App'
import { useSessionStore } from './entities/session'
import { api } from './shared/api/apiClient'

api.interceptors.request.use((config) => {
  const { accessToken } = useSessionStore.getState()
  if (accessToken) config.headers.set('Authorization', `Bearer ${accessToken}`)
  return config
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

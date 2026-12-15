import { TamaguiProvider } from '@tamagui/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { useSessionStore } from '../entities/session'
import { AuthPage } from '../pages/auth'
import { ChatsPage } from '../pages/chats'
import { config } from '../shared/config/tamagui'
import { SessionProvider } from './providers/SessionProvider'

import './styles/global.css'

const queryClient = new QueryClient()

function AppRoutes() {
  const isAuthenticated = useSessionStore((store) => !!store.accessToken)

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          isAuthenticated ? <Navigate to="/chats" replace /> : <AuthPage />
        }
      />
      <Route
        path="/chats"
        element={
          isAuthenticated ? <ChatsPage /> : <Navigate to="/auth" replace />
        }
      />
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? '/chats' : '/auth'} replace />}
      />
    </Routes>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TamaguiProvider config={config} defaultTheme="dark">
        <BrowserRouter>
          <SessionProvider>
            <AppRoutes />
          </SessionProvider>
        </BrowserRouter>
      </TamaguiProvider>
    </QueryClientProvider>
  )
}

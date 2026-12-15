import { ButtonFrame, ButtonText } from '@tamagui/button'
import { Text, View } from '@tamagui/core'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState, type ReactNode } from 'react'

import { restoreSession } from './restoreSession'

export function SessionProvider({ children }: { children: ReactNode }) {
  const client = useQueryClient()
  const [status, setStatus] = useState<'checking' | 'ready' | 'error'>(
    'checking',
  )

  useEffect(() => {
    if (status !== 'checking') return

    let active = true
    restoreSession(client).then(
      () => {
        if (active) setStatus('ready')
      },
      () => {
        if (active) setStatus('error')
      },
    )

    return () => {
      active = false
    }
  }, [client, status])

  if (status === 'ready') return children

  return (
    <View
      role="main"
      className="min-h-svh items-center justify-center gap-4 bg-background px-4 font-sans text-body"
    >
      {status === 'checking' ? (
        <Text role="status" className="text-foreground">
          Восстанавливаем сессию…
        </Text>
      ) : (
        <>
          <Text role="alert" className="text-error">
            Не удалось проверить сессию.
          </Text>
          <ButtonFrame
            render={<button type="button" />}
            onPress={() => setStatus('checking')}
            className="min-h-11.5 cursor-pointer rounded-xl bg-action-start bg-linear-135 from-action-start to-action-end px-5 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ButtonText className="text-action text-background">
              Попробовать ещё раз
            </ButtonText>
          </ButtonFrame>
        </>
      )}
    </View>
  )
}

import { Text, View } from '@tamagui/core'

import { AuthForm } from '../../../features/auth'
import yogMark from '../../../shared/assets/yog-mark.svg'
import { AuthBackground } from './AuthBackground'

export function AuthPage() {
  return (
    <View
      role="main"
      className="relative isolate min-h-svh items-center justify-center bg-background px-4 py-6 font-sans text-body"
    >
      <AuthBackground />
      <View
        aria-labelledby="entry-title"
        className="w-full max-w-102.5 rounded-3xl border border-field bg-surface p-8"
      >
        <View className="mb-8.5 flex-row items-center gap-3">
          <img
            src={yogMark}
            alt=""
            width={42}
            height={36}
            className="shrink-0"
          />
          <Text className="text-wordmark text-foreground">Yog</Text>
        </View>
        <AuthForm />
      </View>
    </View>
  )
}

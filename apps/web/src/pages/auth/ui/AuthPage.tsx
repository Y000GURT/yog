import { AuthForm } from '@/features/auth'
import { View } from '@tamagui/core'

import { AuthBackground } from './AuthBackground.web'
import { AuthLogo } from './AuthLogo.web'

export function AuthPage() {
  return (
    <View
      role="main"
      className="relative isolate min-h-svh items-center justify-center bg-background px-4 py-6 font-sans text-body"
    >
      <AuthBackground />
      <View
        aria-labelledby="entry-title"
        className="relative z-10 w-full max-w-102.5 rounded-3xl border border-field bg-surface p-8"
      >
        <View className="mb-8.5 items-start">
          <AuthLogo />
        </View>
        <AuthForm />
      </View>
    </View>
  )
}

import { createTamagui, createTokens } from '@tamagui/core'

import { colors as palette } from './tailwind.config'

const colors = {
  background: palette.background,
  color: palette.foreground,
  surface: palette.surface,
  field: palette.field,
  muted: palette.muted,
  accent: palette.accent,
  actionStart: palette['action-start'],
  actionEnd: palette['action-end'],
  messageStart: palette['message-start'],
  messageEnd: palette['message-end'],
  messageCaption: palette['message-caption'],
  error: palette.error,
}

export const config = createTamagui({
  tokens: createTokens({
    color: colors,
    size: { control: 44 },
    space: { md: 16 },
    radius: { md: 12 },
    zIndex: { base: 0 },
  }),
  themes: { dark: colors },
})

type YogConfig = typeof config

declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends YogConfig {
    themes: YogConfig['themes']
  }
}

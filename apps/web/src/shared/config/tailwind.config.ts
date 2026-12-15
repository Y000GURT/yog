import type { Config } from 'tailwindcss'

export const colors = {
  background: '#000000',
  surface: '#101014',
  field: '#1B1922',
  foreground: '#F6F1FF',
  muted: '#AAA3B7',
  accent: '#B899FF',
  'action-start': '#B28CFF',
  'action-end': '#875BEC',
  'message-start': '#34205E',
  'message-end': '#553198',
  'message-caption': '#DECFFF',
  error: '#FF919D',
}

export default {
  theme: {
    extend: {
      colors,
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      fontSize: {
        wordmark: [
          '2.5rem',
          { lineHeight: '1.1', fontWeight: '800', letterSpacing: '-0.085em' },
        ],
        heading: ['1.625rem', { lineHeight: '1.25', fontWeight: '700' }],
        body: ['1rem', { lineHeight: '1.5' }],
        action: ['1rem', { lineHeight: '1.5', fontWeight: '700' }],
        label: ['0.875rem', { lineHeight: '1.25rem' }],
        caption: ['0.8125rem', { lineHeight: '1.125rem' }],
      },
    },
  },
} satisfies Config

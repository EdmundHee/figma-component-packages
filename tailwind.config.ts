import type { Config } from 'tailwindcss'
import { preset } from './src/tailwind.preset'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,ts}',
  ],
  presets: [preset],
} satisfies Config

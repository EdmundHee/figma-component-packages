import type { Config } from 'tailwindcss'

export const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        brand: {
          default: '#5ACC5A',
          basic: '#11AA4F',
          dark: '#005C34',
        },
        primary: {
          DEFAULT: '#007CE0',
          hover: '#0058B6',
          active: '#002C83',
          light: '#D0F4FF',
          muted: '#8ED7FF',
        },
        danger: {
          DEFAULT: '#E0241A',
          dark: '#99140A',
          darkest: '#440505',
          light: '#FFE0E0',
          muted: '#FFADAD',
        },
        ink: '#0C2028',
        surface: '#FAFAFB',
        muted: '#E5E5E5',
        disabled: '#D4D4D4',
      },
      borderRadius: {
        pill: '120px',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      padding: {
        'btn-x': '16px',
        'btn-y': '8px',
        'btn-sm-x': '8px',
        'btn-sm-y': '4px',
      },
      gap: {
        'btn-icon': '4px',
      },
    },
  },
}

# Component Package

A Vue 3 + TypeScript component library with a Tailwind CSS design token preset. Built from a Figma export using Claude Code.

This repo serves as an **example** of what designers can provide (Figma exports) and how they get turned into a reusable, installable component package.

## Quick Start

### 1. Install

```bash
npm install git+https://github.com/EdmundHee/figma-component-packages.git
```

### 2. Add the Tailwind preset

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'
import { preset } from 'component-package/preset'

export default {
  presets: [preset],
  // ... your config
} satisfies Config
```

### 3. Import and use

```vue
<script setup lang="ts">
import { Button } from 'component-package'
</script>

<template>
  <Button variant="primary">Click me</Button>
</template>
```

## Button Component

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'primary' \| 'outline' \| 'special' \| 'danger' \| 'danger-outline' \| 'basic'` | `'default'` | Visual style |
| `size` | `'md' \| 'sm'` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Disabled state |

### Slots

| Slot | Description |
|------|-------------|
| `default` | Button label text |
| `icon` | Prepended icon (any component or SVG) |

### Examples

```vue
<!-- Basic variants -->
<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="special">Special</Button>
<Button variant="danger">Danger</Button>
<Button variant="danger-outline">Danger Outline</Button>
<Button variant="basic">Basic</Button>

<!-- With icon -->
<Button variant="primary">
  <template #icon>
    <PlusIcon />
  </template>
  Add Item
</Button>

<!-- Small size -->
<Button variant="primary" size="sm">Small</Button>

<!-- Disabled -->
<Button variant="primary" disabled>Disabled</Button>
```

All native `<button>` attributes (`type`, `aria-label`, etc.) are passed through automatically.

## Design Tokens

The Tailwind preset provides these tokens across your project:

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `brand-default` | `#5ACC5A` | Default button |
| `brand-basic` | `#11AA4F` | Basic button |
| `brand-dark` | `#005C34` | Active state |
| `primary` | `#007CE0` | Primary button |
| `primary-hover` | `#0058B6` | Primary hover |
| `primary-active` | `#002C83` | Primary active |
| `primary-light` | `#D0F4FF` | Special hover |
| `primary-muted` | `#8ED7FF` | Special active |
| `danger` | `#E0241A` | Danger button |
| `danger-dark` | `#99140A` | Danger hover |
| `danger-darkest` | `#440505` | Danger active |
| `danger-light` | `#FFE0E0` | Danger outline hover |
| `danger-muted` | `#FFADAD` | Danger outline active |
| `ink` | `#0C2028` | Dark text |
| `surface` | `#FAFAFB` | Light surface |
| `muted` | `#E5E5E5` | Disabled background |
| `disabled` | `#D4D4D4` | Disabled text/border |

### Other Tokens

| Token | Value | Tailwind Class |
|-------|-------|---------------|
| Border radius (pill) | `120px` | `rounded-pill` |
| Font family | Roboto | `font-sans` |
| Button padding | `8px 16px` | `px-btn-x py-btn-y` |
| Small button padding | `4px 8px` | `px-btn-sm-x py-btn-sm-y` |
| Icon gap | `4px` | `gap-btn-icon` |

## Development

```bash
npm run dev        # Start dev playground (preview components)
npm run build      # Build library (dist/index.js + type declarations)
npm run test       # Run unit tests (Vitest)
npm run typecheck  # Type check with vue-tsc
```

## Project Structure

```
src/
  index.ts                 # Package entry — exports components, preset, types
  tailwind.preset.ts       # Design tokens as Tailwind preset
  types/
    components.ts          # TypeScript type definitions
  components/
    Button/
      Button.vue           # Button component
      index.ts             # Re-export
  __tests__/
    Button.test.ts         # Unit tests (14 tests)
  playground/
    App.vue                # Dev playground showcasing all variants
    main.ts                # Dev entry point
figma-export/              # Original Figma design export (reference)
```

## Adding New Components

1. Create `src/components/YourComponent/YourComponent.vue`
2. Create `src/components/YourComponent/index.ts` (barrel export)
3. Add types to `src/types/components.ts`
4. Re-export from `src/index.ts`
5. Add any new design tokens to `src/tailwind.preset.ts`
6. Add to the dev playground in `src/playground/App.vue`

No build config changes needed — new components are automatically available after the next build.

## Tech Stack

- **Vue 3.5** + TypeScript 5.6
- **Tailwind CSS 3.4** (preset-based design tokens)
- **Vite 6** (library mode build)
- **Vitest 3** + Vue Test Utils (unit testing)

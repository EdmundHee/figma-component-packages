<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps, ButtonVariant } from '@/types/components'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'default',
  size: 'md',
  disabled: false,
})

const variantClasses: Record<ButtonVariant, { base: string; hover: string; active: string; disabled: string }> = {
  default: {
    base: 'bg-brand-default text-white',
    hover: 'hover:bg-surface hover:text-ink hover:border hover:border-disabled',
    active: 'active:bg-muted active:text-ink active:border active:border-disabled',
    disabled: 'bg-muted text-surface',
  },
  primary: {
    base: 'bg-primary text-white',
    hover: 'hover:bg-primary-hover',
    active: 'active:bg-primary-active',
    disabled: 'bg-muted text-surface',
  },
  outline: {
    base: 'bg-transparent text-ink border border-disabled',
    hover: 'hover:bg-surface hover:border-disabled',
    active: 'active:bg-muted active:border-disabled',
    disabled: 'bg-transparent text-disabled border-disabled',
  },
  special: {
    base: 'bg-transparent text-primary border border-primary',
    hover: 'hover:bg-primary-light hover:border-primary',
    active: 'active:bg-primary-muted active:border-primary',
    disabled: 'bg-transparent text-disabled border-disabled',
  },
  danger: {
    base: 'bg-danger text-white',
    hover: 'hover:bg-danger-dark',
    active: 'active:bg-danger-darkest',
    disabled: 'bg-muted text-surface',
  },
  'danger-outline': {
    base: 'bg-transparent text-danger border border-danger',
    hover: 'hover:bg-danger-light hover:border-danger',
    active: 'active:bg-danger-muted active:border-danger',
    disabled: 'bg-transparent text-disabled border-disabled',
  },
  basic: {
    base: 'bg-brand-basic text-white',
    hover: 'hover:bg-brand-basic',
    active: 'active:bg-brand-dark',
    disabled: 'bg-muted text-surface',
  },
}

const sizeClasses = computed(() => {
  return props.size === 'sm'
    ? 'px-btn-sm-x py-btn-sm-y'
    : 'px-btn-x py-btn-y'
})

const classes = computed(() => {
  const v = variantClasses[props.variant]

  if (props.disabled) {
    return [
      'inline-flex items-center gap-btn-icon rounded-pill font-sans text-sm cursor-not-allowed',
      sizeClasses.value,
      v.disabled,
    ].join(' ')
  }

  return [
    'inline-flex items-center gap-btn-icon rounded-pill font-sans text-sm cursor-pointer transition-colors',
    sizeClasses.value,
    v.base,
    v.hover,
    v.active,
  ].join(' ')
})
</script>

<template>
  <button :class="classes" :disabled="disabled" v-bind="$attrs">
    <span v-if="$slots.icon" class="flex items-center">
      <slot name="icon" />
    </span>
    <slot />
  </button>
</template>

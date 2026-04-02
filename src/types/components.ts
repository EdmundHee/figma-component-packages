export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'outline'
  | 'special'
  | 'danger'
  | 'danger-outline'
  | 'basic'

export type ButtonSize = 'md' | 'sm'

export interface ButtonProps {
  /** Visual style of the button */
  variant?: ButtonVariant
  /** Button size */
  size?: ButtonSize
  /** Disabled state */
  disabled?: boolean
}

import { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const variantStyles = {
  primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]',
  secondary: 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-alt)]',
  danger: 'bg-[var(--color-danger)] text-white hover:bg-[#dc2626]',
}

const sizeStyles = {
  sm: 'px-[var(--spacing-md)] py-[var(--spacing-sm)] text-[var(--font-size-sm)]',
  md: 'px-[var(--spacing-lg)] py-[var(--spacing-md)] text-[var(--font-size-base)]',
  lg: 'px-[var(--spacing-xl)] py-[var(--spacing-lg)] text-[var(--font-size-lg)]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'rounded-[var(--radius-md)] font-[var(--font-weight-medium)] transition-colors duration-[var(--transition-fast)] active:opacity-90',
        variantStyles[variant],
        sizeStyles[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

import { cn } from '@/shared/lib/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id || `input-${Math.random()}`

  return (
    <div className="flex flex-col gap-[var(--spacing-sm)]">
      {label && (
        <label htmlFor={inputId} className="text-[var(--font-size-sm)] font-[var(--font-weight-medium)] text-[var(--color-text-primary)]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          'px-[var(--spacing-md)] py-[var(--spacing-sm)] border rounded-[var(--radius-md)] text-[var(--font-size-base)] transition-colors duration-[var(--transition-fast)]',
          'border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)]',
          'focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent',
          error && 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]',
          className,
        )}
        {...props}
      />
      {error && (
        <span className="text-[var(--font-size-sm)] text-[var(--color-danger)]">
          {error}
        </span>
      )}
    </div>
  )
}

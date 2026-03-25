import { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface CardProps {
  children: ReactNode
  title?: string
  className?: string
}

export function Card({ children, title, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] p-[var(--spacing-lg)] shadow-[var(--shadow-sm)]',
        className,
      )}
    >
      {title && (
        <h2 className="text-[var(--font-size-xl)] font-[var(--font-weight-semibold)] text-[var(--color-text-primary)] mb-[var(--spacing-md)]">
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

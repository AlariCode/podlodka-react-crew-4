import { cn } from '@/shared/lib/cn'
import styles from './SearchBar.module.css'

interface SearchBarProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onFilterClick?: () => void
  className?: string
}

export function SearchBar({
  placeholder = 'Найти кофе...',
  value,
  onChange,
  onFilterClick,
  className,
}: SearchBarProps) {
  return (
    <div className={cn(styles.searchBar, className)}>
      <svg
        className={styles.searchIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />

      <button
        className={styles.filterButton}
        onClick={onFilterClick}
        type="button"
        aria-label="Фильтры"
      >
        <svg
          className={styles.filterIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="21" y1="4" x2="14" y2="4" />
          <line x1="10" y1="4" x2="3" y2="4" />
          <line x1="21" y1="12" x2="12" y2="12" />
          <line x1="8" y1="12" x2="3" y2="12" />
          <line x1="21" y1="20" x2="16" y2="20" />
          <line x1="12" y1="20" x2="3" y2="20" />
          <line x1="14" y1="2" x2="14" y2="6" />
          <line x1="8" y1="10" x2="8" y2="14" />
          <line x1="16" y1="18" x2="16" y2="22" />
        </svg>
      </button>
    </div>
  )
}

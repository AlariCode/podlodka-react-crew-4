import { cn } from '@/shared/lib/cn'

interface UserAvatarProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'w-8 h-8 text-[var(--font-size-xs)]',
  md: 'w-10 h-10 text-[var(--font-size-sm)]',
  lg: 'w-12 h-12 text-[var(--font-size-base)]',
}

export function UserAvatar({ src, alt, size = 'md', className }: UserAvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        'rounded-full object-cover',
        sizeClasses[size],
        className,
      )}
    />
  )
}

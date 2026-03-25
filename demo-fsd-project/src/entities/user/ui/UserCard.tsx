import { User } from '../model/types'
import { Card } from '@/shared/ui'
import { UserAvatar } from './UserAvatar'

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="flex items-center gap-[var(--spacing-lg)]">
      <UserAvatar src={user.avatar} alt={user.name} size="md" />
      <div className="flex-1">
        <h3 className="text-[var(--font-size-lg)] font-[var(--font-weight-semibold)] text-[var(--color-text-primary)]">
          {user.name}
        </h3>
        <p className="text-[var(--font-size-sm)] text-[var(--color-text-secondary)]">
          {user.email}
        </p>
      </div>
    </Card>
  )
}

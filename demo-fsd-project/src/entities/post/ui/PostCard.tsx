import { Post } from '../model/types'
import { Card } from '@/shared/ui'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Card>
      <div className="flex flex-col gap-[var(--spacing-md)]">
        <div>
          <h3 className="text-[var(--font-size-lg)] font-[var(--font-weight-semibold)] text-[var(--color-text-primary)]">
            {post.title}
          </h3>
          <p className="text-[var(--font-size-sm)] text-[var(--color-text-secondary)] mt-[var(--spacing-xs)]">
            by {post.authorName} • {date}
          </p>
        </div>
        <p className="text-[var(--font-size-base)] text-[var(--color-text-primary)] line-clamp-3">
          {post.content}
        </p>
        <div className="flex items-center gap-[var(--spacing-md)] text-[var(--font-size-sm)] text-[var(--color-text-secondary)]">
          <button className="hover:text-[var(--color-primary)] transition-colors">
            ❤️ {post.likes}
          </button>
        </div>
      </div>
    </Card>
  )
}

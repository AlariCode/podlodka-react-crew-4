import { useState } from 'react'
import { Button, Input, Card } from '@/shared/ui'
import { useCreatePost } from '../model/useCreatePost'
import { useUserStore } from '@/entities/user'

interface CreatePostFormProps {
  onPostCreated?: () => void
}

export function CreatePostForm({ onPostCreated }: CreatePostFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({})
  const { submit, isLoading, error } = useCreatePost()
  const { user } = useUserStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: typeof errors = {}

    if (!title.trim()) newErrors.title = 'Title is required'
    if (!content.trim()) newErrors.content = 'Content is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (!user) {
      setErrors({ title: 'Please login first' })
      return
    }

    setErrors({})
    const result = await submit(title, content, user.id, user.name)

    if (result) {
      setTitle('')
      setContent('')
      onPostCreated?.()
    }
  }

  return (
    <Card title="Create Post" className="w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-[var(--spacing-md)]">
        {error && (
          <div className="p-[var(--spacing-md)] bg-[var(--color-danger-light)] border border-[var(--color-danger)] rounded-[var(--radius-md)] text-[var(--color-danger)]">
            {error}
          </div>
        )}

        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          disabled={isLoading || !user}
          placeholder="Share your thoughts..."
        />

        <div className="flex flex-col gap-[var(--spacing-sm)]">
          <label htmlFor="content" className="text-[var(--font-size-sm)] font-[var(--font-weight-medium)] text-[var(--color-text-primary)]">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isLoading || !user}
            placeholder="What's on your mind?"
            className="px-[var(--spacing-md)] py-[var(--spacing-sm)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-[var(--font-size-base)] transition-colors duration-[var(--transition-fast)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent min-h-[120px] bg-[var(--color-background)] text-[var(--color-text-primary)] resize-none"
          />
          {errors.content && (
            <span className="text-[var(--font-size-sm)] text-[var(--color-danger)]">
              {errors.content}
            </span>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={isLoading || !user}
          className="w-full"
        >
          {isLoading ? 'Creating...' : 'Create Post'}
        </Button>
      </form>
    </Card>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreatePostForm } from '@/features/create-post'
import { PostCard } from '@/entities/post'
import { fetchPosts, type Post } from '@/entities/post'
import { useUserStore } from '@/entities/user'
import { ROUTES } from '@/shared/config/routes'
import { Card } from '@/shared/ui'

export function DashboardPage() {
  const { user } = useUserStore()
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate(ROUTES.HOME)
      return
    }
    loadPosts()
  }, [user, navigate])

  const loadPosts = async () => {
    setIsLoading(true)
    try {
      const data = await fetchPosts()
      setPosts(data)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePostCreated = async () => {
    await loadPosts()
  }

  if (!user) {
    return null
  }

  return (
    <div className="max-w-2xl mx-auto space-y-[var(--spacing-xl)]">
      <div>
        <h1 className="text-[var(--font-size-3xl)] font-[var(--font-weight-bold)] text-[var(--color-text-primary)]">
          Dashboard
        </h1>
        <p className="text-[var(--font-size-lg)] text-[var(--color-text-secondary)] mt-[var(--spacing-md)]">
          Create and manage your posts
        </p>
      </div>

      <CreatePostForm onPostCreated={handlePostCreated} />

      <Card title="Recent Posts">
        {isLoading ? (
          <p className="text-[var(--color-text-secondary)]">Loading posts...</p>
        ) : posts.length > 0 ? (
          <div className="space-y-[var(--spacing-lg)]">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-[var(--color-text-secondary)]">No posts yet. Create one!</p>
        )}
      </Card>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { LoginForm } from '@/features/auth'
import { PostCard } from '@/entities/post'
import { fetchPosts, type Post } from '@/entities/post'
import { useUserStore } from '@/entities/user'

export function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useUserStore()

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    setIsLoading(true)
    try {
      const data = await fetchPosts()
      setPosts(data)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex gap-[var(--spacing-lg)]">
      {/* Left section - Posts */}
      <div className="flex-1">
        <div className="mb-[var(--spacing-xl)]">
          <h1 className="text-[var(--font-size-3xl)] font-[var(--font-weight-bold)] text-[var(--color-text-primary)]">
            Welcome to FSD Demo
          </h1>
          <p className="text-[var(--font-size-lg)] text-[var(--color-text-secondary)] mt-[var(--spacing-md)]">
            A demonstration of Feature-Sliced Design architecture in React
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-[var(--spacing-2xl)]">
            <p className="text-[var(--color-text-secondary)]">Loading posts...</p>
          </div>
        ) : (
          <div className="space-y-[var(--spacing-lg)]">
            {posts.length > 0 ? (
              posts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-[var(--spacing-2xl)]">
                <p className="text-[var(--color-text-secondary)]">No posts yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right section - Login */}
      {!user && (
        <div className="w-96 flex-shrink-0">
          <div className="sticky top-[80px]">
            <LoginForm />
          </div>
        </div>
      )}
    </div>
  )
}

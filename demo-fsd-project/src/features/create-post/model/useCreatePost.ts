import { useState } from 'react'
import { createPostApi } from '../api/createPostApi'
import { createPost } from '@/entities/post/api/postApi'

export function useCreatePost() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (
    title: string,
    content: string,
    authorId: string,
    authorName: string,
  ) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await createPostApi({
        title,
        content,
        authorId,
        authorName,
      })

      if (response.success) {
        const newPost = await createPost(title, content, authorId, authorName)
        return newPost
      } else {
        setError(response.error || 'Failed to create post')
        return null
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create post'
      setError(message)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return { submit, isLoading, error }
}

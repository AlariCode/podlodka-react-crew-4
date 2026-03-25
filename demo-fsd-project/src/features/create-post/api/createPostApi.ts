export interface CreatePostPayload {
  title: string
  content: string
  authorId: string
  authorName: string
}

export interface CreatePostResponse {
  success: boolean
  postId?: string
  error?: string
}

export async function createPostApi(
  payload: CreatePostPayload,
): Promise<CreatePostResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (payload.title && payload.content) {
        resolve({
          success: true,
          postId: `post_${Date.now()}`,
        })
      } else {
        resolve({
          success: false,
          error: 'Title and content are required',
        })
      }
    }, 500)
  })
}

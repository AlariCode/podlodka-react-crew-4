import { Post } from '../model/types'

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with Feature-Sliced Design',
    content:
      'Feature-Sliced Design is an architectural methodology for structuring frontend applications. It helps organize code in a way that makes it easy to navigate and maintain as your project grows.',
    authorId: '1',
    authorName: 'Alice Johnson',
    createdAt: '2024-03-15T10:00:00Z',
    likes: 24,
  },
  {
    id: '2',
    title: 'React 18 - What\'s New',
    content:
      'React 18 introduces automatic batching, concurrent features, and the new Suspense components. These improvements make it easier to build performant applications with better user experience.',
    authorId: '2',
    authorName: 'Bob Smith',
    createdAt: '2024-03-14T14:30:00Z',
    likes: 42,
  },
  {
    id: '3',
    title: 'TypeScript Best Practices',
    content:
      'TypeScript provides static type checking which helps catch errors before runtime. Using strict mode and proper typing patterns can significantly improve code quality and developer experience.',
    authorId: '3',
    authorName: 'Carol White',
    createdAt: '2024-03-13T09:15:00Z',
    likes: 18,
  },
  {
    id: '4',
    title: 'Vite - The Modern Build Tool',
    content:
      'Vite offers lightning-fast development with native ES modules and optimized production builds. It\'s becoming the go-to build tool for modern web development projects.',
    authorId: '1',
    authorName: 'Alice Johnson',
    createdAt: '2024-03-12T16:45:00Z',
    likes: 35,
  },
]

export async function fetchPosts(): Promise<Post[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPosts)
    }, 300)
  })
}

export async function fetchPostById(postId: string): Promise<Post | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPosts.find((p) => p.id === postId) || null)
    }, 300)
  })
}

export async function createPost(
  title: string,
  content: string,
  authorId: string,
  authorName: string,
): Promise<Post> {
  const newPost: Post = {
    id: `${Date.now()}`,
    title,
    content,
    authorId,
    authorName,
    createdAt: new Date().toISOString(),
    likes: 0,
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      mockPosts.unshift(newPost)
      resolve(newPost)
    }, 300)
  })
}

import { User } from '../model/types'

const mockUsers: Record<string, User> = {
  '1': {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  '2': {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  '3': {
    id: '3',
    name: 'Carol White',
    email: 'carol@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
}

export async function fetchUser(userId: string): Promise<User | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUsers[userId] || null)
    }, 300)
  })
}

export async function fetchUsers(): Promise<User[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(Object.values(mockUsers))
    }, 300)
  })
}

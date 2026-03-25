export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  token?: string
  error?: string
}

export async function loginApi(credentials: LoginCredentials): Promise<AuthResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (credentials.email && credentials.password) {
        resolve({
          success: true,
          token: `token_${Date.now()}`,
        })
      } else {
        resolve({
          success: false,
          error: 'Invalid credentials',
        })
      }
    }, 500)
  })
}

export async function logoutApi(): Promise<AuthResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true })
    }, 300)
  })
}

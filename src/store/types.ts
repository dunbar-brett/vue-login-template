import type { User } from '@/types'

export interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}

export interface RootState {
  auth: AuthState
}

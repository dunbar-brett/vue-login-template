import type { ActionContext } from 'vuex';
import type { AuthState, RootState } from '@/store/types';
import type { User, LoginCredentials, RegisterData } from '@/types';
import { authApi } from '@/services/api/auth';

const TOKEN_KEY = 'auth_token'

function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export default {
  namespaced: true,

  state: (): AuthState => ({
    user: null,
    token: getStoredToken(),
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated(state: AuthState): boolean {
      return !!state.token && !!state.user
    },
    currentUser(state: AuthState): User | null {
      return state.user
    },
    authError(state: AuthState): string | null {
      return state.error
    },
    authLoading(state: AuthState): boolean {
      return state.loading
    },
  },

  mutations: {
    SET_USER(state: AuthState, user: User | null) {
      state.user = user
    },
    SET_TOKEN(state: AuthState, token: string | null) {
      state.token = token
      if (token) {
        localStorage.setItem(TOKEN_KEY, token)
      } else {
        localStorage.removeItem(TOKEN_KEY)
      }
    },
    SET_LOADING(state: AuthState, loading: boolean) {
      state.loading = loading
    },
    SET_ERROR(state: AuthState, error: string | null) {
      state.error = error
    },
    CLEAR_AUTH(state: AuthState) {
      state.user = null
      state.token = null
      state.error = null
      localStorage.removeItem(TOKEN_KEY)
    },
  },

  actions: {
    async login(
      { commit }: ActionContext<AuthState, RootState>,
      credentials: LoginCredentials
    ): Promise<boolean> {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await authApi.login(credentials)
        commit('SET_USER', response.user)
        commit('SET_TOKEN', response.token)
        return true
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Login failed'
        commit('SET_ERROR', message)
        return false
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async register(
      { commit }: ActionContext<AuthState, RootState>,
      data: RegisterData
    ): Promise<boolean> {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await authApi.register(data)
        commit('SET_USER', response.user)
        commit('SET_TOKEN', response.token)
        return true
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Registration failed'
        commit('SET_ERROR', message)
        return false
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async checkAuth({ commit, state }: ActionContext<AuthState, RootState>): Promise<void> {
      const token = state.token ?? getStoredToken()
      if (!token) return
      commit('SET_LOADING', true)
      try {
        const user = await authApi.me(token)
        commit('SET_USER', user)
        commit('SET_TOKEN', token)
      } catch {
        commit('CLEAR_AUTH')
      } finally {
        commit('SET_LOADING', false)
      }
    },

    logout({ commit }: ActionContext<AuthState, RootState>): void {
      commit('CLEAR_AUTH')
    },
  },
}

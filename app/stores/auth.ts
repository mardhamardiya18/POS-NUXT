import { defineStore } from 'pinia'

interface UserState {
  id: string
  name: string
  username: string
  role: 'admin' | 'cashier'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserState | null>(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Rehydrate user profile from secure cookie on application launch
  async function fetchUser() {
    loading.value = true
    try {
      const data = await $fetch<UserState>('/api/auth/me')
      user.value = data
    } catch (error) {
      user.value = null
    } finally {
      loading.value = false
    }
  }

  // Handle Login
  async function login(username: string, password: string) {
    loading.value = true
    try {
      const data = await $fetch<UserState>('/api/auth/login', {
        method: 'POST',
        body: { username, password }
      })
      user.value = data
      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        message: error.data?.message || 'Login failed. Please check your credentials.'
      }
    } finally {
      loading.value = false
    }
  }

  // Handle Logout
  async function logout() {
    loading.value = true
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
      user.value = null
      navigateTo('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    loading,
    isAuthenticated,
    isAdmin,
    fetchUser,
    login,
    logout
  }
})

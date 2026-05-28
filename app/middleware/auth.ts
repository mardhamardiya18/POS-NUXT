import { useAuthStore } from '../stores/auth'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const auth = useAuthStore()

  // 1. If not logged in inside Pinia, attempt to fetch user from secure HTTP-only cookie
  if (!auth.isAuthenticated) {
    await auth.fetchUser()
  }

  // 2. If session is still empty, block route transition and redirect to login page
  if (!auth.isAuthenticated) {
    return navigateTo('/login')
  }
})

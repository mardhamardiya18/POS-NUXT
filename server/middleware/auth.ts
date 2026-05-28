import { getUserFromEvent } from '../utils/auth'

declare module 'h3' {
  interface H3EventContext {
    user?: {
      id: string
      name: string
      username: string
      role: 'admin' | 'cashier'
    }
  }
}

export default defineEventHandler(async (event) => {
  // Extract user from request cookies
  const user = await getUserFromEvent(event)

  if (user) {
    // Inject user session into the request context for all API routes to consume
    event.context.user = {
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role
    }
  }
})

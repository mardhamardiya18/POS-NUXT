import { getUserFromEvent } from '../../utils/auth'

export default defineEventHandler((event) => {
  const user = getUserFromEvent(event)

  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized - Not logged in'
    })
  }

  // Return authenticated user info (excluding password hash)
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role
  }
})

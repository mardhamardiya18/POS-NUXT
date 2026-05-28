import bcrypt from 'bcryptjs'
import { getUserByUsername } from '../../data/db'
import { signToken } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { username, password } = body

  if (!username || !password) {
    throw createError({
      statusCode: 400,
      message: 'Username and password are required'
    })
  }

  // Read DB and find user
  const user = await getUserByUsername(username)

  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'User not found'
    })
  }

  // Compare password hash
  const isMatch = bcrypt.compareSync(password, user.passwordHash)
  if (!isMatch) {
    throw createError({
      statusCode: 401,
      message: 'Invalid password'
    })
  }

  // Sign token
  const token = signToken(user)

  // Set HTTP-only cookie for secure session storage
  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 // 1 day
  })

  // Return user info (omitting password hash)
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role
  }
})

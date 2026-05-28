import jwt from 'jsonwebtoken'
import { H3Event } from 'h3'
import { getUserById, User } from '../data/db'

const JWT_SECRET = process.env.JWT_SECRET || 'monolith_pos_super_secret_key_12345'

export interface JWTPayload {
  id: string
  name: string
  username: string
  role: 'admin' | 'cashier'
}

// Generate JWT token
export function signToken(user: User): string {
  const payload: JWTPayload = {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' })
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch (error) {
    return null
  }
}

// Extract and verify user from H3 Event cookies
export async function getUserFromEvent(event: H3Event): Promise<User | null> {
  const cookies = parseCookies(event)
  const token = cookies.auth_token

  if (!token) return null

  const decoded = verifyToken(token)
  if (!decoded) return null

  const user = await getUserById(decoded.id)
  return user
}

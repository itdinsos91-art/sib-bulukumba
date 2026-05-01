import { db } from '@/lib/db'
import { User, Session } from '@prisma/client'
import bcrypt from 'bcryptjs'

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Create session
export async function createSession(userId: string): Promise<Session> {
  // Generate a random session token
  const sessionToken = generateToken()
  
  // Set session to expire in 7 days
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  
  const session = await db.session.create({
    data: {
      userId,
      sessionToken,
      expires,
    },
  })
  
  return session
}

// Get session by token
export async function getSession(sessionToken: string): Promise<Session | null> {
  const session = await db.session.findUnique({
    where: { sessionToken },
    include: { user: true },
  })
  
  // Check if session is expired
  if (!session || session.expires < new Date()) {
    return null
  }
  
  return session
}

// Delete session (logout)
export async function deleteSession(sessionToken: string): Promise<void> {
  await db.session.deleteMany({
    where: { sessionToken },
  })
}

// Get user by email
export async function getUserByEmail(email: string): Promise<User | null> {
  return db.user.findUnique({
    where: { email },
  })
}

// Get user by ID
export async function getUserById(id: string): Promise<User | null> {
  return db.user.findUnique({
    where: { id },
  })
}

// Generate random token
function generateToken(): string {
  return crypto.randomUUID()
}

// Check if user has specific role
export function hasRole(user: User, roles: string[]): boolean {
  return roles.includes(user.role)
}

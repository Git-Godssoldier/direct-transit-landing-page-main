import * as jose from 'jose'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'a-very-secure-secret-key-at-least-32-chars-long'
)

export async function signToken(payload: { email: string; membershipId: string }) {
  const jwt = await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d') // Token expires in 7 days
    .sign(JWT_SECRET)
  
  return jwt
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET)
    return payload as { email: string; membershipId: string }
  } catch (error) {
    console.error('Token verification failed:', error)
    return null
  }
}

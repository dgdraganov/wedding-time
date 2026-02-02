import { randomBytes, randomUUID } from 'crypto'

/**
 * Generate a cryptographically secure UUID token for guest invitations
 * @returns A UUID string (e.g., '550e8400-e29b-41d4-a716-446655440000')
 */
export function generateInvitationToken(): string {
  return randomUUID()
}

/**
 * Generate a legacy 64-character hex token (kept for backwards compatibility)
 * @returns A 64-character hexadecimal string
 */
export function generateLegacyToken(): string {
  return randomBytes(32).toString('hex')
}

/**
 * Validate that a token matches the expected format (UUID or legacy hex)
 * @param token The token to validate
 * @returns True if the token is valid UUID or 64 hex characters
 */
export function isValidTokenFormat(token: string): boolean {
  // UUID format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  // Legacy 64 hex characters
  const hexRegex = /^[a-f0-9]{64}$/

  return uuidRegex.test(token) || hexRegex.test(token)
}

/**
 * Check if a token is a valid UUID format
 * @param token The token to validate
 * @returns True if the token is a valid UUID
 */
export function isValidUUID(token: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  return uuidRegex.test(token)
}

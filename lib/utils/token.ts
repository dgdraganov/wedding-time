import { randomBytes } from 'crypto'

/**
 * Generate a cryptographically secure random token for guest invitations
 * @returns A 64-character hexadecimal string
 */
export function generateInvitationToken(): string {
  return randomBytes(32).toString('hex')
}

/**
 * Validate that a token matches the expected format
 * @param token The token to validate
 * @returns True if the token is valid format (64 hex characters)
 */
export function isValidTokenFormat(token: string): boolean {
  return /^[a-f0-9]{64}$/.test(token)
}

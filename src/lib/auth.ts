import crypto from 'crypto';
import { cookies } from 'next/headers';

export const AUTH_COOKIE_NAME = 'mb_admin_session';

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  return null;
}

export function createSessionToken(email: string): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET must be configured (minimum 16 characters).');
  }
  return crypto.createHmac('sha256', secret).update(`admin:${email}`).digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies whether the current request carries a valid signed admin session cookie.
 * Fails closed when ADMIN_SESSION_SECRET or ADMIN_EMAIL is not configured.
 */
export async function checkAdminAuth(): Promise<boolean> {
  const secret = getSessionSecret();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  if (!secret || !adminEmail) {
    return false;
  }

  const cookieStore = await cookies();
  const session = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!session) return false;

  const expected = crypto.createHmac('sha256', secret).update(`admin:${adminEmail}`).digest('hex');
  return safeEqual(session, expected);
}

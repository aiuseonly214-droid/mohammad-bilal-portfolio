import { cookies } from 'next/headers';

export const AUTH_COOKIE_NAME = 'mb_admin_session';

export const SESSION_TOKEN =
  process.env.ADMIN_SESSION_SECRET || 'mb_local_dev_token_not_for_production';

/**
 * Verifies whether the current request carries a valid admin session cookie.
 */
export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(AUTH_COOKIE_NAME);
  return session?.value === SESSION_TOKEN;
}

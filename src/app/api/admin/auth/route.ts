import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  AUTH_COOKIE_NAME,
  createSessionToken,
  safeEqual,
  checkAdminAuth,
} from '@/lib/auth';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET?.trim()) {
      console.error('Admin auth environment variables are not fully configured.');
      return NextResponse.json(
        { error: 'Server authentication configuration missing' },
        { status: 500 }
      );
    }

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    const emailMatch = safeEqual(email.trim().toLowerCase(), ADMIN_EMAIL.toLowerCase());
    const passwordMatch = safeEqual(password, ADMIN_PASSWORD);

    if (emailMatch && passwordMatch) {
      const token = createSessionToken(ADMIN_EMAIL);
      const cookieStore = await cookies();
      cookieStore.set(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return NextResponse.json({ success: true, email: ADMIN_EMAIL });
    }

    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
  return NextResponse.json({ success: true });
}

export async function GET() {
  const isAuthenticated = await checkAdminAuth();
  return NextResponse.json({ isAuthenticated, email: isAuthenticated ? ADMIN_EMAIL : null });
}

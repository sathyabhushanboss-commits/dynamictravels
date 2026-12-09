import { NextResponse } from 'next/server';
import { ADMIN_COOKIE } from '@/lib/admin-auth';
import { startAdminSession } from '@/lib/admin-session';
import { checkPassword, findAdminForLogin } from '@/lib/auth-db';

// Email + password sign-in. On success the admin session starts straight away.
export async function POST(req) {
  const { email, password } = await req.json().catch(() => ({}));
  if (!email || !password) return NextResponse.json({ error: 'Enter your email and password.' }, { status: 400 });

  let admin;
  try {
    admin = await findAdminForLogin(email);
  } catch (err) {
    console.error('[admin-login]', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
  if (!admin || !checkPassword(password, admin.passwordHash)) {
    return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 });
  }

  // Password-only sign-in: no one-time code step for the admin portal.
  return startAdminSession(admin, req);
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, '', { maxAge: 0, path: '/' });
  return res;
}

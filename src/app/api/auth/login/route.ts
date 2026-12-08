import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmailOrGoogleSub } from '@/lib/user-store';
import { setSessionCookie, verifyPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  let body: { email?: unknown; password?: unknown; remember?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const remember = body.remember === true;

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  try {
    const user = await findUserByEmailOrGoogleSub(email);
    if (!user || !user.password_hash || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    await setSessionCookie(
      { uid: user.id, email: user.email, name: user.full_name, role: user.role },
      remember ? 30 : 7
    );

    return NextResponse.json({
      ok: true,
      user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role },
    });
  } catch {
    return NextResponse.json({ error: 'Sign in failed. Please try again.' }, { status: 500 });
  }
}

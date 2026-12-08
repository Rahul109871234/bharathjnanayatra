import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createUser, findUserByEmailOrGoogleSub, recordConsent } from '@/lib/user-store';
import { hashPassword, setSessionCookie } from '@/lib/auth';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(['child', 'parent', 'teacher']);

export async function POST(req: NextRequest) {
  let body: {
    fullName?: unknown;
    email?: unknown;
    password?: unknown;
    role?: unknown;
    age?: unknown;
    parentEmail?: unknown;
    parentalConsent?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const role = typeof body.role === 'string' && ALLOWED_ROLES.has(body.role) ? body.role : 'parent';
  const parsedAge = body.age ? Number(body.age) : null;

  if (fullName.length < 2 || fullName.length > 80) {
    return NextResponse.json({ error: 'Full name must be 2–80 characters.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (password.length < 8 || !/^(?=.*[A-Z])(?=.*\d).+$/.test(password)) {
    return NextResponse.json(
      { error: 'Password must be at least 8 characters with one uppercase letter and one number.' },
      { status: 400 }
    );
  }

  const isUnder18 = role === 'child' || (parsedAge !== null && parsedAge < 18);
  const parentEmail = typeof body.parentEmail === 'string' ? body.parentEmail.trim().toLowerCase() : '';
  const parentalConsent = body.parentalConsent === true;

  if (isUnder18) {
    if (!EMAIL_RE.test(parentEmail)) {
      return NextResponse.json(
        { error: 'A valid parent or guardian email is required for learners under 18 (DPDP Act 2023).' },
        { status: 400 }
      );
    }
    if (!parentalConsent) {
      return NextResponse.json(
        { error: 'Verifiable parental or guardian consent is required for learners under 18.' },
        { status: 400 }
      );
    }
  }

  try {
    const existing = await findUserByEmailOrGoogleSub(email);
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const userId = crypto.randomUUID();
    const now = new Date().toISOString();

    await createUser({
      id: userId,
      full_name: fullName,
      email,
      role,
      age: parsedAge,
      google_sub: null,
      password_hash: hashPassword(password),
      created_at: now,
    });

    if (isUnder18) {
      await recordConsent({
        id: crypto.randomUUID(),
        user_id: userId,
        parent_email: parentEmail,
        child_age: parsedAge ?? 12,
        consented_at: now,
      });
    }

    await setSessionCookie({ uid: userId, email, name: fullName, role });
    return NextResponse.json({ ok: true, user: { id: userId, fullName, email, role } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to create account right now.' }, { status: 500 });
  }
}

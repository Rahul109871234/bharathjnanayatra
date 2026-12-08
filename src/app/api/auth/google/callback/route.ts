import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createUser, findUserByEmailOrGoogleSub, linkGoogleSub } from '@/lib/user-store';
import { setSessionCookie } from '@/lib/auth';

interface GoogleUserInfo {
  sub: string;
  email: string;
  name?: string;
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const store = await cookies();
  const expectedState = store.get('bjy_oauth_state')?.value;
  store.delete('bjy_oauth_state');

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(new URL('/sign-up-login-screen?error=oauth_state', req.url));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/sign-up-login-screen?error=google_not_configured', req.url));
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const redirectUri = `${origin}/api/auth/google/callback`;

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    const tokenJson = await tokenRes.json();
    if (!tokenRes.ok || !tokenJson?.access_token) {
      return NextResponse.redirect(new URL('/sign-up-login-screen?error=oauth_token', req.url));
    }

    const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });
    const profile = (await userRes.json()) as GoogleUserInfo;
    if (!userRes.ok || !profile?.sub || !profile?.email) {
      return NextResponse.redirect(new URL('/sign-up-login-screen?error=oauth_profile', req.url));
    }

    const email = profile.email.toLowerCase();
    const fullName = profile.name?.trim() || email.split('@')[0];

    const existing = await findUserByEmailOrGoogleSub(email, profile.sub);

    let uid: string;
    let role = 'parent';
    let name = fullName;

    if (existing) {
      uid = existing.id;
      role = existing.role;
      name = existing.full_name;
      await linkGoogleSub(uid, profile.sub);
    } else {
      uid = crypto.randomUUID();
      await createUser({
        id: uid,
        full_name: fullName,
        email,
        role,
        age: null,
        google_sub: profile.sub,
        password_hash: null,
        created_at: new Date().toISOString(),
      });
    }

    await setSessionCookie({ uid, email, name, role });
    return NextResponse.redirect(new URL('/knowledge-worlds-hub', req.url));
  } catch {
    return NextResponse.redirect(new URL('/sign-up-login-screen?error=oauth_failed', req.url));
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(['parent', 'school', 'adult_for_self']);

// Simple in-memory rate limit (max 5 requests per minute per IP)
const rateMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (rateMap.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= 5) {
    rateMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateMap.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429 }
    );
  }

  let body: { name?: unknown; email?: unknown; role?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const rawRole = typeof body.role === 'string' ? body.role.trim() : 'parent';
  const role = ALLOWED_ROLES.has(rawRole) ? rawRole : 'parent';

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: 'Please enter a valid name (2–80 characters).' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const createdAt = new Date().toISOString();

  // Optional Cloudflare D1 REST integration when env vars are configured
  const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const cfD1Id = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const cfToken = process.env.CLOUDFLARE_API_TOKEN;

  if (cfAccountId && cfD1Id && cfToken) {
    try {
      const res = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${cfAccountId}/d1/database/${cfD1Id}/query`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sql: 'INSERT INTO waitlist (name, email, role, created_at) VALUES (?, ?, ?, ?)',
            params: [name, email, role, createdAt],
          }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data?.success) {
        const msg = JSON.stringify(data?.errors ?? '');
        if (msg.includes('UNIQUE')) {
          return NextResponse.json({ error: 'This email is already on the waitlist.' }, { status: 409 });
        }
        return NextResponse.json({ error: 'Unable to save right now. Please try again.' }, { status: 502 });
      }
      return NextResponse.json({ ok: true, storage: 'd1' }, { status: 201 });
    } catch {
      return NextResponse.json({ error: 'Network error saving to waitlist.' }, { status: 502 });
    }
  }

  // Local file fallback for development before env vars are configured
  const storePath = path.join(process.cwd(), 'Data', 'waitlist-submissions.json');
  try {
    let entries: Array<{ name: string; email: string; role: string; createdAt: string }> = [];
    try {
      const raw = await fs.readFile(storePath, 'utf8');
      entries = JSON.parse(raw);
    } catch {
      entries = [];
    }

    if (entries.some((e) => e.email === email)) {
      return NextResponse.json({ error: 'This email is already on the waitlist.' }, { status: 409 });
    }

    entries.push({ name, email, role, createdAt });
    await fs.mkdir(path.dirname(storePath), { recursive: true });
    await fs.writeFile(storePath, JSON.stringify(entries, null, 2), 'utf8');
    return NextResponse.json({ ok: true, storage: 'local' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save waitlist entry.' }, { status: 500 });
  }
}

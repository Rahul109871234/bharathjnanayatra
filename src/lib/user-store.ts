import { promises as fs } from 'fs';
import path from 'path';
import { queryD1 } from './d1';

export interface UserRecord {
  id: string;
  full_name: string;
  email: string;
  role: string;
  age: number | null;
  google_sub: string | null;
  password_hash: string | null;
  created_at: string;
}

export interface ConsentRecord {
  id: string;
  user_id: string;
  parent_email: string;
  child_age: number;
  consented_at: string;
}

function hasD1Config(): boolean {
  return Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID &&
      process.env.CLOUDFLARE_D1_DATABASE_ID &&
      process.env.CLOUDFLARE_API_TOKEN
  );
}

const USERS_FILE = path.join(process.cwd(), 'Data', 'users-local.json');
const CONSENTS_FILE = path.join(process.cwd(), 'Data', 'consents-local.json');

async function readJson<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

async function writeJson<T>(filePath: string, rows: T[]): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(rows, null, 2), 'utf8');
}

export async function findUserByEmailOrGoogleSub(
  email: string,
  googleSub?: string
): Promise<UserRecord | null> {
  if (hasD1Config()) {
    const rows = googleSub
      ? await queryD1<UserRecord>(
          'SELECT id, full_name, email, role, age, google_sub, password_hash, created_at FROM users WHERE google_sub = ? OR email = ? LIMIT 1',
          [googleSub, email]
        )
      : await queryD1<UserRecord>(
          'SELECT id, full_name, email, role, age, google_sub, password_hash, created_at FROM users WHERE email = ? LIMIT 1',
          [email]
        );
    return rows[0] ?? null;
  }

  const users = await readJson<UserRecord>(USERS_FILE);
  return (
    users.find(
      (u) => u.email === email || (googleSub ? u.google_sub === googleSub : false)
    ) ?? null
  );
}

export async function createUser(user: UserRecord): Promise<void> {
  if (hasD1Config()) {
    await queryD1(
      'INSERT INTO users (id, full_name, email, role, age, google_sub, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        user.id,
        user.full_name,
        user.email,
        user.role,
        user.age,
        user.google_sub,
        user.password_hash,
        user.created_at,
      ]
    );
    return;
  }

  const users = await readJson<UserRecord>(USERS_FILE);
  users.push(user);
  await writeJson(USERS_FILE, users);
}

export async function linkGoogleSub(userId: string, googleSub: string): Promise<void> {
  if (hasD1Config()) {
    await queryD1('UPDATE users SET google_sub = COALESCE(google_sub, ?) WHERE id = ?', [
      googleSub,
      userId,
    ]);
    return;
  }

  const users = await readJson<UserRecord>(USERS_FILE);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx !== -1 && !users[idx].google_sub) {
    users[idx].google_sub = googleSub;
    await writeJson(USERS_FILE, users);
  }
}

export async function recordConsent(consent: ConsentRecord): Promise<void> {
  if (hasD1Config()) {
    await queryD1(
      'INSERT INTO consents (id, user_id, parent_email, child_age, consented_at) VALUES (?, ?, ?, ?, ?)',
      [
        consent.id,
        consent.user_id,
        consent.parent_email,
        consent.child_age,
        consent.consented_at,
      ]
    );
    return;
  }

  const consents = await readJson<ConsentRecord>(CONSENTS_FILE);
  consents.push(consent);
  await writeJson(CONSENTS_FILE, consents);
}

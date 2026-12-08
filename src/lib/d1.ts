export interface D1QueryResult<T = Record<string, unknown>> {
  results: T[];
  success: boolean;
}

export class D1ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'D1ConfigError';
  }
}

export async function queryD1<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !databaseId || !apiToken) {
    throw new D1ConfigError(
      'Cloudflare D1 environment variables (CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID, CLOUDFLARE_API_TOKEN) are not configured.'
    );
  }

  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql, params }),
      cache: 'no-store',
    }
  );

  const json = await res.json();
  if (!res.ok || !json?.success) {
    const errText = JSON.stringify(json?.errors ?? res.statusText);
    throw new Error(`D1 query failed: ${errText}`);
  }

  const first = json.result?.[0] as D1QueryResult<T> | undefined;
  return first?.results ?? [];
}

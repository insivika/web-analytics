// Mercury bank API (read-only token): https://docs.mercury.com/reference/listtransactions
// Used by the ROI page's money in / money out view. Never logs the token.

import type { BankTxn } from '@/lib/money';

const DEFAULT_API_URL = 'https://api.mercury.com/api/v1';
const PAGE_SIZE = 1000;
const MAX_PAGES = 10;

/** The "Cash Flow Calendar" checking account: the product's own money in and out. */
const DEFAULT_ACCOUNT_ID = '1a48d8c6-f7c8-11f0-a839-7311233014dc';
/** Main checking: only the payouts named in MERCURY_PAYOUT_NAMES are read from it. */
const DEFAULT_PAYOUT_ACCOUNT_ID = '566e0776-18b9-11ef-9bbb-5fd23f7f8a36';
/** Apple pays App Store proceeds into main checking instead of the product account. */
const DEFAULT_PAYOUT_NAMES = 'Apple';

export interface MercuryConfig {
  token: string;
  apiUrl: string;
  accountId: string;
  payoutAccountId: string | null;
  payoutNames: string[];
}

export function getMercuryConfig(env = process.env): MercuryConfig | null {
  const token = env.MERCURY_API_TOKEN?.trim();
  if (!token) return null;
  const payoutAccountId = (env.MERCURY_PAYOUT_ACCOUNT_ID ?? DEFAULT_PAYOUT_ACCOUNT_ID).trim();
  return {
    token,
    apiUrl: (env.MERCURY_API_URL || DEFAULT_API_URL).replace(/\/$/, ''),
    accountId: (env.MERCURY_ACCOUNT_ID || DEFAULT_ACCOUNT_ID).trim(),
    payoutAccountId: payoutAccountId || null,
    payoutNames: (env.MERCURY_PAYOUT_NAMES ?? DEFAULT_PAYOUT_NAMES)
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean),
  };
}

interface RawTxn {
  id: string;
  accountId: string;
  amount: number;
  status: string;
  kind: string;
  createdAt: string;
  postedAt?: string | null;
  counterpartyName: string;
  counterpartyNickname?: string | null;
  mercuryCategory?: string | null;
  categoryData?: { name?: string | null } | null;
  dashboardLink?: string | null;
}

const toTxn = (t: RawTxn): BankTxn => ({
  id: t.id,
  accountId: t.accountId,
  amount: Number(t.amount),
  status: t.status,
  kind: t.kind,
  date: t.postedAt ?? t.createdAt,
  name: (t.counterpartyNickname || t.counterpartyName || 'Unknown').trim(),
  category: t.categoryData?.name ?? t.mercuryCategory ?? null,
  link: t.dashboardLink ?? null,
});

async function listTxns(
  config: MercuryConfig,
  query: Record<string, string>,
  fetchFn: typeof fetch,
): Promise<BankTxn[]> {
  const out: BankTxn[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < MAX_PAGES; page++) {
    const params = new URLSearchParams({ ...query, limit: String(PAGE_SIZE), order: 'asc' });
    if (cursor) params.set('start_after', cursor);
    const res = await fetchFn(`${config.apiUrl}/transactions?${params}`, {
      headers: { Authorization: `Bearer ${config.token}`, Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) {
      const hint =
        res.status === 401 || res.status === 403
          ? 'Check MERCURY_API_TOKEN (a read-only token is enough).'
          : '';
      throw new Error(`Mercury returned ${res.status}. ${hint}`.trim());
    }
    const body = (await res.json()) as {
      transactions?: RawTxn[];
      page?: { nextPage?: string | null };
    };
    const rows = body.transactions ?? [];
    out.push(...rows.map(toTxn));
    cursor = body.page?.nextPage ?? null;
    if (!cursor || rows.length === 0) break;
  }

  return out;
}

/**
 * Posted and pending transactions since `since` (yyyy-MM-dd): everything in the
 * product account, plus the named payouts (money in only) from main checking.
 */
export async function fetchMercuryTxns(
  config: MercuryConfig,
  since: string,
  fetchFn: typeof fetch = fetch,
): Promise<BankTxn[]> {
  const account = { accountId: config.accountId };
  const calls = [
    listTxns(config, { ...account, status: 'sent', postedStart: since }, fetchFn),
    // Pending rows have no posted date yet, so they are asked for separately.
    listTxns(config, { ...account, status: 'pending', start: since }, fetchFn),
  ];
  if (config.payoutAccountId && config.payoutNames.length) {
    calls.push(
      listTxns(
        config,
        { accountId: config.payoutAccountId, status: 'sent', postedStart: since },
        fetchFn,
      ).then(rows =>
        rows.filter(
          t =>
            t.amount > 0 &&
            t.kind !== 'internalTransfer' &&
            config.payoutNames.includes(t.name.toLowerCase()),
        ),
      ),
    );
  }

  const seen = new Set<string>();
  return (await Promise.all(calls)).flat().filter(t => {
    if (seen.has(t.id)) return false;
    seen.add(t.id);
    return true;
  });
}

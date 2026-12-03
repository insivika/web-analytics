import { fetchMercuryTxns, getMercuryConfig } from '@/lib/bank/mercury';
import { type BankTxn, buildMoneyMonths, buildUpcoming, toMoneyTxns } from '@/lib/money';
import prisma from '@/lib/prisma';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { lastMonths, monthStart, ROI_MONTHS } from '@/lib/roi';
import { canViewWebsite } from '@/permissions';

// Money in and money out from the Mercury bank account, by UTC month, plus the
// charges expected next. Read live from Mercury and cached briefly.
export const maxDuration = 30;

const CACHE_MS = 5 * 60 * 1000;
const UNBILLED_LOOKBACK_DAYS = 70;
let cache: { at: number; key: string; txns: BankTxn[] } | null = null;

async function getDailySpend(websiteId: string, now: Date) {
  const from = new Date(+now - UNBILLED_LOOKBACK_DAYS * 86_400_000);
  const rows = await prisma.rawQuery(
    `
    select to_char(date, 'YYYY-MM-DD') as date, channel,
      coalesce(sum(spend_usd), 0)::float as "spendUsd"
    from ad_spend
    where website_id = {{websiteId::uuid}} and date >= {{from}}::date
    group by 1, 2
    `,
    { websiteId, from: from.toISOString().slice(0, 10) },
    'getRoiDailySpend',
  );
  return (rows as any[]).map(r => ({
    date: String(r.date),
    channel: String(r.channel),
    spendUsd: Number(r.spendUsd),
  }));
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { websiteId } = await params;

  if (!(await canViewWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const config = getMercuryConfig();
  if (!config) {
    return json({ connected: false });
  }

  const now = new Date();
  const months = lastMonths(ROI_MONTHS, now);
  const since = monthStart(months[0]);
  const key = `${config.accountId}|${since}`;

  let bank: BankTxn[];
  let asOf = now;
  let fetchError: string | null = null;
  if (cache && cache.key === key && +now - cache.at < CACHE_MS) {
    bank = cache.txns;
    asOf = new Date(cache.at);
  } else {
    try {
      bank = await fetchMercuryTxns(config, since);
      cache = { at: +now, key, txns: bank };
    } catch (e) {
      if (!cache || cache.key !== key) {
        return json({ connected: true, error: (e as Error).message });
      }
      bank = cache.txns;
      asOf = new Date(cache.at);
      fetchError = (e as Error).message;
    }
  }

  const txns = toMoneyTxns(bank);
  const spend = await getDailySpend(websiteId, now);

  return json({
    connected: true,
    error: fetchError,
    asOf,
    months: buildMoneyMonths(months, txns),
    txns,
    upcoming: buildUpcoming(txns, spend, now),
  });
}

// Next calendar month's expected money in and out of the bank: pure computations
// (unit-tested). Everything is on a bank basis, like the rest of the money view:
// what is expected to land in or leave the account during that UTC month.
//
// Money in
//   - Stripe pays out within days, so a month's payouts are that month's charges:
//     monthly renewals of today's subscribers, yearly renewals falling due, and
//     new customers at the recent pace.
//   - Apple pays a fiscal month (ends on the last Saturday) about 33 days later.
//   - Google Play pays a calendar month around the 15th of the next one.
// Money out
//   - Bills that repeat monthly.
//   - Google Ads bills a month's spend early in the next month; Meta bills as
//     spend accrues, so its charges track the month's own spend.

import { type DailySpend, type MoneyTxn, monthlyBills } from '@/lib/money';
import { monthOf, type StripeTxn, YEARLY_MIN_USD } from '@/lib/roi';

const round2 = (n: number) => Math.round(n * 100) / 100 + 0;
const DAY = 86_400_000;

export interface Range {
  low: number;
  likely: number;
  high: number;
}

export interface OutlookLine {
  key: string;
  label: string;
  side: 'in' | 'out';
  range: Range;
  /** One short line on where the number comes from. */
  note: string;
}

export interface Outlook {
  /** yyyy-MM being projected. */
  month: string;
  lines: OutlookLine[];
  moneyIn: Range;
  moneyOut: Range;
  net: Range;
}

/** RevenueCat proceeds per UTC month for each store. */
export type StoreProceeds = Map<string, { appStore: number; playStore: number }>;

export interface OutlookInput {
  now: Date;
  stripe: StripeTxn[];
  /** Null when RevenueCat is not connected. */
  stores: StoreProceeds | null;
  txns: MoneyTxn[];
  spend: DailySpend[];
}

const exact = (n: number): Range => ({ low: round2(n), likely: round2(n), high: round2(n) });
const range = (low: number, likely: number, high: number): Range => ({
  low: round2(Math.min(low, likely)),
  likely: round2(likely),
  high: round2(Math.max(high, likely)),
});
const addRanges = (rows: Range[]): Range => ({
  low: round2(rows.reduce((s, r) => s + r.low, 0)),
  likely: round2(rows.reduce((s, r) => s + r.likely, 0)),
  high: round2(rows.reduce((s, r) => s + r.high, 0)),
});

/** yyyy-MM shifted by `n` months. */
export function shiftMonth(month: string, n: number): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}
const daysIn = (month: string) => {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};
const monthsBetween = (from: string, to: string) => {
  const [fy, fm] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  return (ty - fy) * 12 + (tm - fm);
};
const pct = (n: number) => `${Math.round(n * 100)}%`;
const monthName = (month: string) =>
  new Date(`${month}-15T12:00:00Z`).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' });

// ---------------------------------------------------------------- Stripe

/** A monthly subscriber counts as active if they paid within this many days. */
export const ACTIVE_MONTHLY_DAYS = 35;
/** Fewer past yearly plans than this is too few to trust their renewal rate. */
export const MIN_YEARLY_SAMPLE = 5;
export const DEFAULT_YEARLY_RENEWAL = 0.5;
/** Yearly renewals are few, so the rate is given this much room either way. */
const YEARLY_RATE_SPREAD = 0.2;

interface Payment {
  key: string;
  month: string;
  at: number;
  gross: number;
  net: number;
}

function payments(stripe: StripeTxn[]): Payment[] {
  return stripe
    .filter(t => t.kind === 'payment' && (t.grossUsd ?? 0) > 0 && (t.userId ?? t.customerRef))
    .map(t => ({
      key: (t.userId ?? t.customerRef) as string,
      month: monthOf(t.occurredAt),
      at: +new Date(t.occurredAt),
      gross: t.grossUsd ?? 0,
      net: t.netUsd ?? t.grossUsd ?? 0,
    }))
    .sort((a, b) => a.at - b.at);
}

/**
 * Share of one month's monthly payers who paid again the next month, for the
 * last three month pairs that are both complete.
 */
export function monthlyRetention(pays: Payment[], thisMonth: string): Range | null {
  const payers = new Map<string, Set<string>>();
  for (const p of pays) {
    if (p.gross >= YEARLY_MIN_USD) continue;
    if (!payers.has(p.month)) payers.set(p.month, new Set());
    payers.get(p.month).add(p.key);
  }
  const rates: number[] = [];
  let stayed = 0;
  let total = 0;
  for (const back of [2, 3, 4]) {
    const from = payers.get(shiftMonth(thisMonth, -back));
    const to = payers.get(shiftMonth(thisMonth, -back + 1)) ?? new Set<string>();
    if (!from?.size) continue;
    const kept = [...from].filter(k => to.has(k)).length;
    rates.push(kept / from.size);
    stayed += kept;
    total += from.size;
  }
  if (!total) return null;
  return { low: Math.min(...rates), likely: stayed / total, high: Math.max(...rates) };
}

/** Share of yearly-size payments followed by another one about a year later. */
export function yearlyRenewalRate(pays: Payment[], now: Date): { rate: number; sample: number } {
  const yearly = pays.filter(p => p.gross >= YEARLY_MIN_USD);
  // Only plans old enough to have had their chance to renew.
  const due = yearly.filter(p => +now - p.at > 396 * DAY);
  const renewed = due.filter(p =>
    yearly.some(q => q.key === p.key && q.at - p.at > 335 * DAY && q.at - p.at < 396 * DAY),
  );
  return due.length >= MIN_YEARLY_SAMPLE
    ? { rate: renewed.length / due.length, sample: due.length }
    : { rate: DEFAULT_YEARLY_RENEWAL, sample: due.length };
}

function stripeLines(stripe: StripeTxn[], now: Date, target: string): OutlookLine[] {
  const pays = payments(stripe);
  const thisMonth = monthOf(now);
  const lines: OutlookLine[] = [];

  // Monthly subscribers: latest payment is monthly-size and recent.
  const latest = new Map<string, Payment>();
  for (const p of pays) latest.set(p.key, p);
  const active = [...latest.values()].filter(
    p => p.gross < YEARLY_MIN_USD && +now - p.at <= ACTIVE_MONTHLY_DAYS * DAY,
  );
  const retention = monthlyRetention(pays, thisMonth);
  if (active.length && retention) {
    // Each renewal between the last payment and the target month is a chance to cancel.
    const expect = (rate: number) =>
      active.reduce((s, p) => s + p.net * rate ** Math.max(monthsBetween(p.month, target), 1), 0);
    lines.push({
      key: 'stripe-monthly',
      label: 'Stripe monthly renewals',
      side: 'in',
      range: range(expect(retention.low), expect(retention.likely), expect(retention.high)),
      note: `${active.length} monthly subscribers; ${pct(retention.likely)} renew each month`,
    });
  }

  // Yearly plans bought in the same month a year earlier.
  const yearAgo = shiftMonth(target, -12);
  const dueYearly = pays.filter(p => p.gross >= YEARLY_MIN_USD && p.month === yearAgo);
  if (dueYearly.length) {
    const { rate, sample } = yearlyRenewalRate(pays, now);
    const full = dueYearly.reduce((s, p) => s + p.net, 0);
    lines.push({
      key: 'stripe-yearly',
      label: 'Stripe yearly renewals',
      side: 'in',
      range: range(
        full * Math.max(rate - YEARLY_RATE_SPREAD, 0),
        full * rate,
        full * Math.min(rate + YEARLY_RATE_SPREAD, 1),
      ),
      note:
        sample >= MIN_YEARLY_SAMPLE
          ? `${dueYearly.length} yearly plans come due; ${pct(rate)} of past ones renewed`
          : `${dueYearly.length} yearly plans come due; too few past renewals, assuming ${pct(rate)}`,
    });
  }

  // New customers: first-ever payments, at the pace of the last three full months.
  const first = new Map<string, Payment>();
  for (const p of pays) if (!first.has(p.key)) first.set(p.key, p);
  const recent = [1, 2, 3].map(i => {
    const month = shiftMonth(thisMonth, -i);
    const rows = [...first.values()].filter(p => p.month === month);
    return { count: rows.length, net: rows.reduce((s, p) => s + p.net, 0) };
  });
  const avg = recent.reduce((s, r) => s + r.net, 0) / recent.length;
  if (avg > 0) {
    const count = recent.reduce((s, r) => s + r.count, 0) / recent.length;
    lines.push({
      key: 'stripe-new',
      label: 'New Stripe customers',
      side: 'in',
      range: range(Math.min(...recent.map(r => r.net)), avg, Math.max(...recent.map(r => r.net))),
      note: `About ${Math.round(count)} a month over the last three months`,
    });
  }

  return lines;
}

// ---------------------------------------------------------------- App stores

/** Apple pays a fiscal month about this many days after it ends. */
export const APPLE_PAYOUT_LAG_DAYS = 33;
/** A bank payout this close to the expected date belongs to that sales month. */
const PAYOUT_MATCH_DAYS = 5;
/** How far an unfinished sales month may land from the last full one. */
const OPEN_MONTH_SPREAD = 0.2;

/** Apple's fiscal months end on the last Saturday of the calendar month. */
export function applePayoutDate(salesMonth: string): string {
  const [y, m] = salesMonth.split('-').map(Number);
  const last = new Date(Date.UTC(y, m, 0));
  const lastSaturday = +last - ((last.getUTCDay() + 1) % 7) * DAY;
  return new Date(lastSaturday + APPLE_PAYOUT_LAG_DAYS * DAY).toISOString().slice(0, 10);
}

/**
 * Apple's real payouts against what RevenueCat estimated for the same sales
 * months. RevenueCat assumes a commission and tax rate; this corrects for it.
 */
export function appleCalibration(txns: MoneyTxn[], stores: StoreProceeds): number {
  let paid = 0;
  let estimated = 0;
  for (const [month, s] of stores) {
    if (s.appStore <= 0) continue;
    const expected = +new Date(`${applePayoutDate(month)}T12:00:00Z`);
    const payouts = txns.filter(
      t =>
        t.group === 'income' &&
        !t.pending &&
        /apple/i.test(t.name) &&
        Math.abs(+new Date(t.date) - expected) <= PAYOUT_MATCH_DAYS * DAY,
    );
    if (!payouts.length) continue;
    paid += payouts.reduce((sum, t) => sum + t.amount, 0);
    estimated += s.appStore;
  }
  if (estimated <= 0) return 1;
  return Math.min(Math.max(paid / estimated, 0.8), 1.5);
}

function storeLines(
  stores: StoreProceeds,
  txns: MoneyTxn[],
  now: Date,
  target: string,
): OutlookLine[] {
  const thisMonth = monthOf(now);
  const lines: OutlookLine[] = [];
  const lastFull = stores.get(shiftMonth(thisMonth, -1)) ?? { appStore: 0, playStore: 0 };

  // Apple: every sales month whose payout date falls in the target month.
  const factor = appleCalibration(txns, stores);
  const appleRanges: Range[] = [];
  const appleMonths: string[] = [];
  let appleOpen = false;
  for (const back of [0, 1, 2, 3]) {
    const sales = shiftMonth(target, -back);
    if (applePayoutDate(sales).slice(0, 7) !== target) continue;
    appleMonths.push(monthName(sales));
    if (sales < thisMonth) {
      appleRanges.push(exact((stores.get(sales)?.appStore ?? 0) * factor));
    } else {
      // Sales still coming in: subscriptions recur, so last month is the guide.
      appleOpen = true;
      const guide = lastFull.appStore * factor;
      appleRanges.push(
        range(guide * (1 - OPEN_MONTH_SPREAD), guide, guide * (1 + OPEN_MONTH_SPREAD)),
      );
    }
  }
  const apple = addRanges(appleRanges);
  if (apple.high > 0) {
    lines.push({
      key: 'apple',
      label: 'App Store payout',
      side: 'in',
      range: apple,
      note: appleOpen
        ? `For ${appleMonths.join(' and ')} sales, estimated from last month`
        : `For ${appleMonths.join(' and ')} sales, already made`,
    });
  }

  // Google Play: the previous calendar month, paid mid-month.
  const playSales = shiftMonth(target, -1);
  if (playSales < thisMonth) {
    const known = stores.get(playSales)?.playStore ?? 0;
    if (known > 0) {
      lines.push({
        key: 'play',
        label: 'Google Play payout',
        side: 'in',
        range: exact(known),
        note: `For ${monthName(playSales)} sales, already made`,
      });
    }
  } else {
    const recent = [1, 2, 3].map(i => stores.get(shiftMonth(thisMonth, -i))?.playStore ?? 0);
    const avg = recent.reduce((s, v) => s + v, 0) / recent.length;
    if (avg > 0) {
      lines.push({
        key: 'play',
        label: 'Google Play payout',
        side: 'in',
        range: range(Math.min(...recent), avg, Math.max(...recent)),
        note: `For ${monthName(playSales)} sales, estimated from the last three months`,
      });
    }
  }

  return lines;
}

// ---------------------------------------------------------------- Money out

/** Average daily spend over the last `days` complete days. */
function dailyRate(spend: DailySpend[], channel: string, now: Date, days: number) {
  const today = now.toISOString().slice(0, 10);
  const from = new Date(+now - days * DAY).toISOString().slice(0, 10);
  const total = spend
    .filter(s => s.channel === channel && s.date >= from && s.date < today)
    .reduce((sum, s) => sum + s.spendUsd, 0);
  return total / days;
}

function costLines(txns: MoneyTxn[], spend: DailySpend[], now: Date, target: string) {
  const thisMonth = monthOf(now);
  const lines: OutlookLine[] = [];

  const bills = monthlyBills(txns, now);
  if (bills.length) {
    const total = bills.reduce((s, b) => s + b.amount, 0);
    const varying = bills.filter(b => b.estimate).reduce((s, b) => s + b.amount, 0);
    lines.push({
      key: 'bills',
      label: 'Monthly bills',
      side: 'out',
      range: range(total - varying * 0.2, total, total + varying * 0.2),
      note: `${bills.length} bills that repeat: ${bills
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 3)
        .map(b => b.name)
        .join(', ')}${bills.length > 3 ? ' and others' : ''}`,
    });
  }

  const rates = (channel: string) => {
    const r = [7, 14, 30].map(d => dailyRate(spend, channel, now, d));
    return { low: Math.min(...r), likely: r[1], high: Math.max(...r) };
  };

  // Google: the charge in the target month is the month before's spend.
  const g = rates('google');
  if (g.high > 0) {
    const billed = shiftMonth(target, -1);
    const today = now.toISOString().slice(0, 10);
    const soFar = spend
      .filter(s => s.channel === 'google' && s.date.startsWith(billed) && s.date < today)
      .reduce((sum, s) => sum + s.spendUsd, 0);
    const elapsed = billed === thisMonth ? now.getUTCDate() - 1 : 0;
    const left = Math.max(daysIn(billed) - elapsed, 0);
    lines.push({
      key: 'google-ads',
      label: 'Google Ads',
      side: 'out',
      range: range(soFar + g.low * left, soFar + g.likely * left, soFar + g.high * left),
      note: `${monthName(billed)} spend, billed in ${monthName(target)}, at $${g.likely.toFixed(2)} a day`,
    });
  }

  // Meta: charged as spend accrues, so the month's own spend.
  const m = rates('meta');
  if (m.high > 0) {
    const days = daysIn(target);
    lines.push({
      key: 'meta-ads',
      label: 'Meta ads',
      side: 'out',
      range: range(m.low * days, m.likely * days, m.high * days),
      note: `At the current $${m.likely.toFixed(2)} a day`,
    });
  }

  return lines;
}

export function buildOutlook(input: OutlookInput): Outlook {
  const { now } = input;
  const target = shiftMonth(monthOf(now), 1);
  const lines = [
    ...stripeLines(input.stripe, now, target),
    ...(input.stores ? storeLines(input.stores, input.txns, now, target) : []),
    ...costLines(input.txns, input.spend, now, target),
  ];
  const moneyIn = addRanges(lines.filter(l => l.side === 'in').map(l => l.range));
  const moneyOut = addRanges(lines.filter(l => l.side === 'out').map(l => l.range));
  return {
    month: target,
    lines,
    moneyIn,
    moneyOut,
    // Worst case pairs the least in with the most out, and the reverse.
    net: {
      low: round2(moneyIn.low - moneyOut.high),
      likely: round2(moneyIn.likely - moneyOut.likely),
      high: round2(moneyIn.high - moneyOut.low),
    },
  };
}

// Money in / money out from the bank account: pure computations (unit-tested).
// Cash basis: a payout or charge counts in the UTC month it posted to the bank,
// so it lines up with the rest of the ROI report's UTC months.

import { monthOf } from '@/lib/roi';

// "+ 0" turns a negative zero into zero.
const round2 = (n: number) => Math.round(n * 100) / 100 + 0;

export interface BankTxn {
  id: string;
  accountId: string;
  /** Signed USD: positive is money in, negative is money out. */
  amount: number;
  status: string;
  kind: string;
  /** Posted time, or created time while still pending. */
  date: string;
  name: string;
  category: string | null;
  link: string | null;
}

export type MoneyGroup = 'income' | 'ads' | 'costs' | 'transfer';

export interface MoneyTxn extends BankTxn {
  group: MoneyGroup;
  month: string;
  pending: boolean;
}

const TRANSFER_KINDS = new Set(['internalTransfer', 'externalTransfer', 'treasuryTransfer']);
const CARD_CREDIT_KINDS = new Set(['debitCardCredit', 'creditCardCredit']);
const isAds = (category: string | null) => /advertis|marketing/i.test(category ?? '');

/**
 * Transfers between own accounts are not income or cost. A card refund is
 * money back from a vendor, so it reduces that vendor's cost instead of
 * counting as income.
 */
export function classify(t: BankTxn): MoneyGroup {
  if (TRANSFER_KINDS.has(t.kind)) return 'transfer';
  if (t.amount > 0 && !CARD_CREDIT_KINDS.has(t.kind)) return 'income';
  return isAds(t.category) ? 'ads' : 'costs';
}

export function toMoneyTxns(txns: BankTxn[]): MoneyTxn[] {
  return txns
    .map(t => ({
      ...t,
      group: classify(t),
      month: monthOf(t.date),
      pending: t.status === 'pending',
    }))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export interface MoneyMonth {
  month: string;
  moneyIn: number;
  ads: number;
  costs: number;
  moneyOut: number;
  net: number;
}

/** Posted money per month. Money out is returned as a positive number. */
export function buildMoneyMonths(months: string[], txns: MoneyTxn[]): MoneyMonth[] {
  return months.map(month => {
    const rows = txns.filter(t => t.month === month && !t.pending);
    const sum = (g: MoneyGroup) =>
      rows.filter(t => t.group === g).reduce((s, t) => s + t.amount, 0);
    const moneyIn = round2(sum('income'));
    const ads = round2(-sum('ads'));
    const costs = round2(-sum('costs'));
    const moneyOut = round2(ads + costs);
    return { month, moneyIn, ads, costs, moneyOut, net: round2(moneyIn - moneyOut) };
  });
}

export function sumMoneyMonths(rows: MoneyMonth[]) {
  const sum = (k: keyof Omit<MoneyMonth, 'month'>) => round2(rows.reduce((s, r) => s + r[k], 0));
  return {
    moneyIn: sum('moneyIn'),
    ads: sum('ads'),
    costs: sum('costs'),
    moneyOut: sum('moneyOut'),
    net: sum('net'),
  };
}

export interface VendorTotal {
  name: string;
  /** Positive: money in for income, money out for ads and costs. */
  total: number;
  count: number;
}

/** Posted totals per payer or vendor in the given months, largest first. */
export function vendorTotals(txns: MoneyTxn[], months: string[], group: MoneyGroup): VendorTotal[] {
  const sign = group === 'income' ? 1 : -1;
  const byName = new Map<string, VendorTotal>();
  for (const t of txns) {
    if (t.group !== group || t.pending || !months.includes(t.month)) continue;
    const row = byName.get(t.name) ?? { name: t.name, total: 0, count: 0 };
    row.total += sign * t.amount;
    row.count += 1;
    byName.set(t.name, row);
  }
  return [...byName.values()]
    .map(r => ({ ...r, total: round2(r.total) }))
    .sort((a, b) => b.total - a.total);
}

export interface Upcoming {
  name: string;
  /** Expected charge, positive USD. */
  amount: number;
  /** yyyy-MM-dd the charge is expected, or null when the date is not known. */
  date: string | null;
  kind: 'pending' | 'recurring' | 'ads';
  /** True when the amount is an estimate (varying bills, accrued ad spend). */
  estimate: boolean;
}

const DAY = 86_400_000;
const day = (d: Date | string) => new Date(d).toISOString().slice(0, 10);

/** Same day next month, clamped to the month's length. */
export function addMonth(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d, last))).toISOString().slice(0, 10);
}

/** How long after its expected day a bill can be late before it stops being expected. */
export const RECURRING_GRACE_DAYS = 5;
export const UPCOMING_WINDOW_DAYS = 31;

export interface MonthlyBill {
  name: string;
  /** Expected charge, positive USD. */
  amount: number;
  /** yyyy-MM-dd the next charge is expected. */
  next: string;
  /** True when recent bills varied, so the amount is their average. */
  estimate: boolean;
}

/**
 * Bills that come about once a month: charged in at least two of the last three
 * full months and no more than once or so per month. The next one is expected a
 * month after the last; a bill more than a few days late is dropped. Usage-billed
 * vendors that charge several times a month (Meta's threshold billing) are left
 * out; see unbilledAds.
 */
export function monthlyBills(txns: MoneyTxn[], now = new Date()): MonthlyBill[] {
  const today = day(now);
  const thisMonth = monthOf(now);
  const lastThree = [1, 2, 3].map(i => {
    const [y, m] = thisMonth.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1 - i, 1)).toISOString().slice(0, 7);
  });

  const byVendor = new Map<string, MoneyTxn[]>();
  for (const t of txns) {
    if (t.pending || t.amount >= 0 || (t.group !== 'costs' && t.group !== 'ads')) continue;
    byVendor.set(t.name, [...(byVendor.get(t.name) ?? []), t]);
  }

  const out: MonthlyBill[] = [];
  for (const [name, rows] of byVendor) {
    const recent = rows.filter(t => lastThree.includes(t.month));
    const monthsCharged = new Set(recent.map(t => t.month)).size;
    if (monthsCharged < 2 || recent.length / monthsCharged > 1.5) continue;
    // Ad platforms are covered by their reported spend, not by a guessed repeat.
    if (rows.some(t => t.group === 'ads') && AD_VENDORS.some(v => v.match.test(name))) continue;

    const sorted = [...rows].sort((a, b) => +new Date(b.date) - +new Date(a.date));
    const next = addMonth(day(sorted[0].date));
    if (+new Date(today) - +new Date(next) > RECURRING_GRACE_DAYS * DAY) continue;

    const amounts = sorted.slice(0, 3).map(t => -t.amount);
    const avg = amounts.reduce((s, a) => s + a, 0) / amounts.length;
    const steady = amounts.every(a => Math.abs(a - amounts[0]) <= 0.02 * amounts[0]);
    out.push({ name, amount: round2(steady ? amounts[0] : avg), next, estimate: !steady });
  }
  return out;
}

/** Monthly bills expected within the upcoming window. */
export function recurringCharges(txns: MoneyTxn[], now = new Date()): Upcoming[] {
  const today = day(now);
  return monthlyBills(txns, now)
    .filter(b => +new Date(b.next) - +new Date(today) <= UPCOMING_WINDOW_DAYS * DAY)
    .map(b => ({
      name: b.name,
      amount: b.amount,
      date: b.next,
      kind: 'recurring' as const,
      estimate: b.estimate,
    }));
}

export interface DailySpend {
  /** yyyy-MM-dd */
  date: string;
  channel: string;
  spendUsd: number;
}

const AD_VENDORS: { channel: string; label: string; match: RegExp }[] = [
  { channel: 'meta', label: 'Meta ads', match: /facebook|meta/i },
  { channel: 'google', label: 'Google Ads', match: /google/i },
];

/**
 * Ad spend the platforms report that the bank has not been charged for yet.
 * Google bills a calendar month early in the next month, so it is everything
 * since the last billed month. Meta bills whenever a threshold is reached, so
 * it is everything after the day of its last charge.
 */
export function unbilledAds(spend: DailySpend[], txns: MoneyTxn[], now = new Date()): Upcoming[] {
  const thisMonth = monthOf(now);
  const out: Upcoming[] = [];

  for (const vendor of AD_VENDORS) {
    const rows = spend.filter(s => s.channel === vendor.channel);
    if (!rows.length) continue;
    const charges = txns
      .filter(t => t.group === 'ads' && !t.pending && t.amount < 0 && vendor.match.test(t.name))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
    const lastCharge = charges[0];

    let from: string;
    let date: string | null = null;
    if (vendor.channel === 'google') {
      const billedThisMonth = lastCharge?.month === thisMonth;
      const [y, m] = thisMonth.split('-').map(Number);
      from = billedThisMonth
        ? `${thisMonth}-01`
        : new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 10);
      if (lastCharge) {
        date = addMonth(day(lastCharge.date));
      }
    } else {
      // Strictly after the charge day: that day's spend is mostly in the charge.
      from = lastCharge ? day(new Date(+new Date(day(lastCharge.date)) + DAY)) : rows[0].date;
    }

    const amount = round2(rows.filter(s => s.date >= from).reduce((s, r) => s + r.spendUsd, 0));
    if (amount > 0) {
      out.push({ name: vendor.label, amount, date, kind: 'ads', estimate: true });
    }
  }
  return out;
}

/** Pending bank charges, then dated bills by date, then undated ad spend. */
export function buildUpcoming(txns: MoneyTxn[], spend: DailySpend[], now = new Date()): Upcoming[] {
  const pending: Upcoming[] = txns
    .filter(t => t.pending && t.amount < 0 && t.group !== 'transfer')
    .map(t => ({
      name: t.name,
      amount: round2(-t.amount),
      date: day(t.date),
      kind: 'pending' as const,
      estimate: false,
    }));
  const ads = unbilledAds(spend, txns, now);
  const recurring = recurringCharges(txns, now);
  const dated = [...recurring, ...ads.filter(a => a.date)].sort((a, b) =>
    (a.date ?? '').localeCompare(b.date ?? ''),
  );
  return [...pending, ...dated, ...ads.filter(a => !a.date)];
}

import { type BankTxn, toMoneyTxns } from '../money';
import { appleCalibration, applePayoutDate, buildOutlook, shiftMonth } from '../moneyOutlook';
import type { StripeTxn } from '../roi';

const now = new Date('2026-12-03T19:00:00Z');
const pay = (key: string, at: string, gross: number): StripeTxn => ({
  kind: 'payment',
  userId: key,
  customerRef: null,
  occurredAt: `${at}T12:00:00Z`,
  grossUsd: gross,
  netUsd: gross - 1,
});

let n = 0;
const bankTxn = (date: string, name: string, amount: number, ads = false): BankTxn => ({
  id: `b${n++}`,
  accountId: 'a',
  amount,
  status: 'sent',
  kind: amount > 0 ? 'other' : 'debitCardTransaction',
  date: `${date}T12:00:00Z`,
  name,
  category: ads ? 'Marketing & Advertising' : amount > 0 ? 'Revenue' : 'Software',
  link: null,
});

describe('applePayoutDate', () => {
  it('is 33 days after the last Saturday of the sales month', () => {
    expect(applePayoutDate('2026-10')).toBe('2026-12-03');
    expect(applePayoutDate('2026-11')).toBe('2026-12-31');
    expect(applePayoutDate('2026-12')).toBe('2027-01-28');
  });
});

describe('shiftMonth', () => {
  it('crosses year ends', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01');
    expect(shiftMonth('2027-01', -12)).toBe('2026-01');
  });
});

describe('appleCalibration', () => {
  it('compares real payouts with the estimate for the matching sales month', () => {
    const stores = new Map([
      ['2026-10', { appStore: 236.31, playStore: 0 }],
      // Pays out Dec 31: no payout yet, so it is left out.
      ['2026-11', { appStore: 267.56, playStore: 0 }],
    ]);
    const txns = toMoneyTxns([bankTxn('2026-12-03', 'Apple', 289.03)]);
    expect(appleCalibration(txns, stores)).toBeCloseTo(289.03 / 236.31, 5);
  });
});

describe('buildOutlook', () => {
  // Ten monthly subscribers since August; one stopped after October.
  const stripe: StripeTxn[] = [];
  for (let i = 0; i < 10; i++) {
    for (const month of ['2026-08', '2026-09', '2026-10', '2026-11']) {
      if (i === 0 && month === '2026-11') continue;
      stripe.push(pay(`m${i}`, `${month}-20`, 11));
    }
  }
  // A yearly plan from January 2026 comes due in the target month.
  stripe.push(pay('y1', '2026-01-10', 60));

  const stores = new Map([
    ['2026-09', { appStore: 0, playStore: 10 }],
    ['2026-10', { appStore: 200, playStore: 30 }],
    ['2026-11', { appStore: 250, playStore: 20 }],
  ]);
  const txns = toMoneyTxns([
    bankTxn('2026-10-22', 'Vercel', -20),
    bankTxn('2026-11-22', 'Vercel', -20),
    bankTxn('2026-12-02', 'Google', -250, true),
  ]);
  const spend = [];
  for (let d = 3; d <= 30; d++) {
    const date = `2026-11-${String(d).padStart(2, '0')}`;
    spend.push({ date, channel: 'google', spendUsd: 10 }, { date, channel: 'meta', spendUsd: 5 });
  }
  for (const date of ['2026-12-01', '2026-12-02']) {
    spend.push({ date, channel: 'google', spendUsd: 10 }, { date, channel: 'meta', spendUsd: 5 });
  }

  const outlook = buildOutlook({ now, stripe, stores, txns, spend });
  const line = (key: string) => outlook.lines.find(l => l.key === key);

  it('projects the next calendar month', () => {
    expect(outlook.month).toBe('2027-01');
  });

  it('carries monthly subscribers forward at the recent renewal rate', () => {
    // 9 active at $10 net, last paid in November: two renewals to reach January.
    const rate = 29 / 30;
    expect(line('stripe-monthly').range.likely).toBeCloseTo(9 * 10 * rate ** 2, 1);
    expect(line('stripe-monthly').note).toContain('9 monthly subscribers');
  });

  it('counts yearly plans due, at the default rate when history is thin', () => {
    expect(line('stripe-yearly').range.likely).toBe(29.5);
  });

  it('uses the store payout calendars', () => {
    // Apple pays December sales in late January: estimated from November.
    expect(line('apple').range.likely).toBe(250);
    expect(line('apple').note).toContain('December');
    // Google Play pays December sales mid-January: average of the last three months.
    expect(line('play').range.likely).toBe(20);
  });

  it('projects bills and ad charges', () => {
    expect(line('bills').range).toEqual({ low: 20, likely: 20, high: 20 });
    // December spend billed in January: 2 days so far plus 29 days at $10.
    expect(line('google-ads').range.likely).toBe(310);
    // Meta is charged as it is spent: 31 days at $5.
    expect(line('meta-ads').range.likely).toBe(155);
  });

  it('nets the worst case against the best', () => {
    expect(outlook.net.likely).toBe(
      Math.round((outlook.moneyIn.likely - outlook.moneyOut.likely) * 100) / 100,
    );
    expect(outlook.net.low).toBeLessThanOrEqual(outlook.net.likely);
    expect(outlook.net.high).toBeGreaterThanOrEqual(outlook.net.likely);
  });
});

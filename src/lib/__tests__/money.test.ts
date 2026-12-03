import {
  addMonth,
  type BankTxn,
  buildMoneyMonths,
  buildUpcoming,
  classify,
  sumMoneyMonths,
  toMoneyTxns,
  vendorTotals,
} from '../money';

let n = 0;
const txn = (
  date: string,
  name: string,
  amount: number,
  extra: Partial<BankTxn> = {},
): BankTxn => ({
  id: `t${n++}`,
  accountId: 'cfc',
  amount,
  status: 'sent',
  kind: amount > 0 ? 'other' : 'debitCardTransaction',
  date: `${date}T12:00:00Z`,
  name,
  category: amount > 0 ? 'Revenue' : 'Software & Subscriptions',
  link: null,
  ...extra,
});
const ad = { category: 'Marketing & Advertising' };

// Shaped like the real account: payouts in, ads and software out, own transfers.
const bank: BankTxn[] = [
  txn('2026-09-06', 'Supabase', -54.89),
  txn('2026-10-06', 'Supabase', -54.89),
  txn('2026-11-06', 'Supabase', -33.61),
  txn('2026-09-22', 'Vercel', -21.95),
  txn('2026-10-22', 'Vercel', -21.95),
  txn('2026-11-22', 'Vercel', -21.95),
  txn('2026-10-11', 'Plaid HQ', -196.5),
  txn('2026-11-02', 'Google', -180.56, ad),
  txn('2026-12-02', 'Google', -257.86, ad),
  txn('2026-11-03', 'Facebook', -66, ad),
  txn('2026-11-06', 'Facebook', -66, ad),
  txn('2026-11-11', 'Facebook', -33.04, ad),
  txn('2026-12-02', 'Facebook', -66, ad),
  txn('2026-11-16', 'Google Play', 131.79),
  txn('2026-11-02', 'Stripe', 112.36),
  txn('2026-12-02', 'Stripe', 109.2),
  txn('2026-12-03', 'Apple', 289.03, { accountId: 'main' }),
  txn('2026-11-11', 'Taho', 200, { kind: 'internalTransfer', category: null }),
  txn('2026-11-20', 'Canva', 19.76, { kind: 'debitCardCredit' }),
  txn('2026-12-03', 'EmailOctopus', -18, { status: 'pending' }),
];
const now = new Date('2026-12-03T18:00:00Z');
const txns = toMoneyTxns(bank);

describe('classify', () => {
  it('separates income, ads, other costs and own transfers', () => {
    const group = (name: string) => classify(bank.find(t => t.name === name));
    expect(group('Stripe')).toBe('income');
    expect(group('Facebook')).toBe('ads');
    expect(group('Supabase')).toBe('costs');
    expect(group('Taho')).toBe('transfer');
    // A card refund lowers costs; it is not income.
    expect(group('Canva')).toBe('costs');
  });
});

describe('buildMoneyMonths', () => {
  const months = buildMoneyMonths(['2026-11', '2026-12'], txns);

  it('sums posted money per month and leaves out transfers and pending rows', () => {
    expect(months[0]).toEqual({
      month: '2026-11',
      moneyIn: 244.15,
      ads: 345.6,
      costs: 35.8,
      moneyOut: 381.4,
      net: -137.25,
    });
    expect(months[1].moneyIn).toBe(398.23);
    expect(months[1].costs).toBe(0);
  });

  it('sums a period and lists vendors largest first', () => {
    expect(sumMoneyMonths(months).moneyIn).toBe(642.38);
    expect(vendorTotals(txns, ['2026-11'], 'ads')).toEqual([
      { name: 'Google', total: 180.56, count: 1 },
      { name: 'Facebook', total: 165.04, count: 3 },
    ]);
    expect(vendorTotals(txns, ['2026-12'], 'income')[0]).toEqual({
      name: 'Apple',
      total: 289.03,
      count: 1,
    });
  });
});

describe('buildUpcoming', () => {
  const spend = [
    { date: '2026-11-30', channel: 'google', spendUsd: 7.91 },
    { date: '2026-12-01', channel: 'google', spendUsd: 10.49 },
    { date: '2026-12-02', channel: 'google', spendUsd: 6.09 },
    { date: '2026-12-02', channel: 'meta', spendUsd: 26.49 },
    { date: '2026-12-03', channel: 'meta', spendUsd: 2.31 },
  ];
  const upcoming = buildUpcoming(txns, spend, now);
  const find = (name: string) => upcoming.find(u => u.name === name);

  it('lists pending charges first', () => {
    expect(upcoming[0]).toMatchObject({ name: 'EmailOctopus', kind: 'pending', amount: 18 });
  });

  it('expects monthly bills a month after the last one', () => {
    expect(find('Vercel')).toEqual({
      name: 'Vercel',
      amount: 21.95,
      date: '2026-12-22',
      kind: 'recurring',
      estimate: false,
    });
    // Varying bill: average of the last three, marked as an estimate.
    expect(find('Supabase')).toMatchObject({ date: '2026-12-06', amount: 47.8, estimate: true });
  });

  it('skips one-off charges and vendors that bill several times a month', () => {
    expect(find('Plaid HQ')).toBeUndefined();
    expect(find('Facebook')).toBeUndefined();
    expect(find('Google')).toBeUndefined();
  });

  it('adds ad spend the bank has not been charged for', () => {
    // Google billed November on Dec 2, so December so far is open.
    expect(find('Google Ads')).toMatchObject({ amount: 16.58, date: '2027-01-02', estimate: true });
    // Meta: spend after the day of its last charge.
    expect(find('Meta ads')).toMatchObject({ amount: 2.31, date: null });
  });
});

describe('addMonth', () => {
  it('clamps to the end of a shorter month', () => {
    expect(addMonth('2026-01-31')).toBe('2026-02-28');
    expect(addMonth('2026-12-02')).toBe('2027-01-02');
  });
});

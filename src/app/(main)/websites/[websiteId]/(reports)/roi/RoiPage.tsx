'use client';
import { Box, Button, Column, Grid, ListItem, Row, Select, Text } from '@umami/react-zen';
import { Fragment, type ReactNode, useState } from 'react';
import { LoadingPanel } from '@/components/common/LoadingPanel';
import { Panel } from '@/components/common/Panel';
import {
  useLocale,
  useMessages,
  useNavigation,
  useRoiMoneyQuery,
  useRoiReportQuery,
  useUpdateQuery,
} from '@/components/hooks';
import { formatDate } from '@/lib/date';
import {
  type MoneyGroup,
  type MoneyMonth,
  type MoneyTxn,
  sumMoneyMonths,
  type Upcoming,
  vendorTotals,
} from '@/lib/money';
import type { Outlook, OutlookLine } from '@/lib/moneyOutlook';
import {
  type MonthRow,
  periodBand,
  periodRows,
  ROI_PERIODS,
  type RoiPeriod,
  sumMonths,
} from '@/lib/roi';
import { type ChartMonth, InOutChart, NetChart, ROI_COLORS } from './RoiCharts';

/** Bank amounts are shown to the cent; they are meant to match Mercury exactly. */
const cents = (n: number) =>
  `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
const TXN_PREVIEW = 25;
const GROUP_NAMES: Record<MoneyGroup, string> = {
  income: 'Money in',
  ads: 'Ads',
  costs: 'Other costs',
  transfer: 'Transfer',
};

const usd = (n: number | null | undefined) =>
  n === null || n === undefined
    ? '—'
    : `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
const int = (n: number) => n.toLocaleString('en-US');
const pct = (part: number, whole: number) =>
  whole > 0 ? `${((part / whole) * 100).toFixed(part / whole < 0.1 ? 1 : 0)}%` : '—';

const Dot = ({ color, dashed }: { color: string; dashed?: boolean }) => (
  <span
    aria-hidden
    style={{
      display: 'inline-block',
      width: 14,
      height: 0,
      borderTop: `3px ${dashed ? 'dashed' : 'solid'} ${color}`,
      marginRight: 8,
      verticalAlign: 'middle',
    }}
  />
);

/** One term of the equation: Stripe + App stores − Meta − Google = Net income. */
function Term({
  label,
  value,
  color,
  dashed,
  sub,
}: {
  label: string;
  value: string;
  color: string;
  dashed?: boolean;
  sub?: string;
}) {
  return (
    <Column
      paddingX="5"
      paddingY="4"
      borderRadius="3"
      border
      gap="1"
      style={{ flex: '1 1 150px', minWidth: 150, borderTop: `3px solid ${color}` }}
    >
      <Text color="muted" size="2" wrap="nowrap">
        <Dot color={color} dashed={dashed} />
        {label}
      </Text>
      <Text size="7" weight="bold" wrap="nowrap">
        {value}
      </Text>
      {sub && (
        <Text color="muted" size="1">
          {sub}
        </Text>
      )}
    </Column>
  );
}

const Op = ({ children }: { children: ReactNode }) => (
  <Column justifyContent="center" style={{ minWidth: 20 }}>
    <Text size="7" color="muted" align="center">
      {children}
    </Text>
  </Column>
);

function Step({ label, value }: { label: string; value: string }) {
  return (
    <Column
      paddingX="5"
      paddingY="4"
      borderRadius="3"
      border
      gap="1"
      style={{ flex: 1, minWidth: 140 }}
    >
      <Text color="muted" size="2">
        {label}
      </Text>
      <Text size="7" weight="bold">
        {value}
      </Text>
    </Column>
  );
}

function Arrow({ rate }: { rate: string }) {
  return (
    <Column alignItems="center" justifyContent="center" style={{ minWidth: 48 }}>
      <Text color="muted">→</Text>
      <Text color="muted" size="1">
        {rate}
      </Text>
    </Column>
  );
}

/** Payers or vendors with their totals, largest first. */
function VendorList({
  rows,
  empty,
}: {
  rows: { name: string; total: number; count: number }[];
  empty: string;
}) {
  if (!rows.length) {
    return (
      <Text color="muted" size="2">
        {empty}
      </Text>
    );
  }
  return (
    <Grid columns="1fr auto" gap="2">
      {rows.map(r => (
        <Fragment key={r.name}>
          <Text>
            {r.name}
            {r.count > 1 && (
              <Text color="muted" size="1">
                {' '}
                × {r.count}
              </Text>
            )}
          </Text>
          <Text align="right">{cents(r.total)}</Text>
        </Fragment>
      ))}
    </Grid>
  );
}

function SubTotal({ label, value }: { label: string; value: number }) {
  return (
    <Row justifyContent="space-between">
      <Text weight="bold">{label}</Text>
      <Text weight="bold">{cents(value)}</Text>
    </Row>
  );
}

export function RoiPage({ websiteId }: { websiteId: string }) {
  const { formatMessage, labels, messages } = useMessages();
  const { locale } = useLocale();
  const { query, router, updateParams } = useNavigation();
  const period: RoiPeriod = (ROI_PERIODS as readonly string[]).includes(query.period)
    ? (query.period as RoiPeriod)
    : '3-months';
  const { data, error, isLoading } = useRoiReportQuery(websiteId);
  const moneyQuery = useRoiMoneyQuery(websiteId);
  const money = moneyQuery.data;
  const sync = useUpdateQuery(`/websites/${websiteId}/roi/sync`);
  const [syncing, setSyncing] = useState(false);
  const [showAllTxns, setShowAllTxns] = useState(false);

  const periodLabels: Record<RoiPeriod, string> = {
    'this-month': formatMessage(labels.roiThisMonth),
    'last-month': formatMessage(labels.roiLastMonth),
    '3-months': formatMessage(labels.roiLast3Months),
    '12-months': formatMessage(labels.roiLast12Months),
  };
  const sourceNames: Record<string, string> = {
    meta: formatMessage(labels.roiMeta),
    google: formatMessage(labels.roiGoogle),
    stripe: formatMessage(labels.roiStripe),
    fx: 'FX',
  };

  const runSync = async () => {
    setSyncing(true);
    try {
      await sync.mutateAsync({ source: 'meta', days: 7 });
      await sync.mutateAsync({ source: 'stripe', days: 14 });
    } finally {
      setSyncing(false);
      sync.touch('roi');
    }
  };

  const months: MonthRow[] = data?.months ?? [];
  // A single picked month (?month=yyyy-MM) takes over from the period buttons.
  const pickedMonth = months.some(m => m.month === query.month) ? (query.month as string) : null;
  const selected = pickedMonth
    ? months.filter(m => m.month === pickedMonth)
    : periodRows(months, period);
  const p = sumMonths(selected);
  const selectedMonths = selected.map(m => m.month);
  const currentMonth = months[months.length - 1]?.month;

  const hasBank = !!money?.connected && !!money?.months;
  const moneyMonths: MoneyMonth[] = money?.months ?? [];
  const moneyByMonth = new Map(moneyMonths.map(m => [m.month, m]));
  const txns: MoneyTxn[] = money?.txns ?? [];
  const upcoming: Upcoming[] = money?.upcoming ?? [];
  const outlook: Outlook | null = money?.outlook ?? null;
  const bank = sumMoneyMonths(moneyMonths.filter(m => selectedMonths.includes(m.month)));
  const income = vendorTotals(txns, selectedMonths, 'income');
  const ads = vendorTotals(txns, selectedMonths, 'ads');
  const costs = vendorTotals(txns, selectedMonths, 'costs');
  const periodTxns = txns.filter(t => selectedMonths.includes(t.month));
  const shownTxns = showAllTxns ? periodTxns : periodTxns.slice(0, TXN_PREVIEW);
  const upcomingTotal = upcoming.reduce((s, u) => s + u.amount, 0);

  // Charts and table start at the first month with any bank activity.
  const firstActive = Math.max(
    months.findIndex(m => {
      const b = moneyByMonth.get(m.month);
      return b ? b.moneyIn !== 0 || b.moneyOut !== 0 : m.moneyIn !== 0 || m.spend !== 0;
    }),
    0,
  );
  const shown = months.slice(firstActive);
  const band = periodBand(
    months.map(m => m.month),
    firstActive,
    selectedMonths,
  );
  const monthDate = (m: string) => new Date(`${m}-01T12:00:00`);
  const short = (m: string) =>
    `${formatDate(monthDate(m), 'MMM', locale)}${m === currentMonth ? '*' : ''}`;
  const long = (m: string) => {
    const name = formatDate(monthDate(m), 'MMMM yyyy', locale);
    return m === currentMonth ? formatMessage(messages.roiSoFar, { month: name }) : name;
  };
  const chartMonths: ChartMonth[] = shown.map(m => {
    const b = moneyByMonth.get(m.month);
    return {
      label: short(m.month),
      moneyIn: b?.moneyIn ?? 0,
      moneyOut: b?.moneyOut ?? 0,
      net: b?.net ?? 0,
    };
  });

  const positive = bank.net >= 0;
  const periodName = pickedMonth ? long(pickedMonth) : periodLabels[period].toLowerCase();
  const fmtDateTime = (d: string | Date) => formatDate(new Date(d), 'PP p', locale);
  const fmtDay = (d: string | Date) => formatDate(new Date(d), 'MMM d', locale);
  const upcomingWhen = (u: Upcoming) => {
    if (u.kind === 'pending') return 'Pending now';
    if (!u.date) return 'When Meta bills next';
    return `Around ${fmtDay(`${u.date}T12:00:00`)}`;
  };

  return (
    <Column gap="6" style={{ minWidth: 0 }}>
      <Row gap="2" wrap="wrap" alignItems="center">
        {ROI_PERIODS.map(id => (
          <Button
            key={id}
            variant={!pickedMonth && id === period ? 'primary' : 'outline'}
            onPress={() => router.push(updateParams({ period: id, month: undefined }))}
          >
            {periodLabels[id]}
          </Button>
        ))}
        {months.length > 0 && (
          // Sized like the buttons so it sits in the same row instead of wrapping.
          <Row width="200px">
            <Select
              aria-label="Pick a month"
              placeholder="Pick a month"
              value={pickedMonth}
              onChange={(value: any) => router.push(updateParams({ month: value }))}
              listProps={{ style: { maxHeight: 320 } }}
            >
              {months
                .slice()
                .reverse()
                .map(m => (
                  <ListItem key={m.month} id={m.month}>
                    {long(m.month)}
                  </ListItem>
                ))}
            </Select>
          </Row>
        )}
      </Row>

      <LoadingPanel
        data={data && money}
        error={error || moneyQuery.error}
        isLoading={isLoading || moneyQuery.isLoading}
        isEmpty={false}
        minHeight="300px"
      >
        {data && money && (
          <Column gap="6">
            {(data.stale?.length > 0 ||
              data.spendFxGaps > 0 ||
              data.syncErrors?.length > 0 ||
              !money.connected ||
              money.error) && (
              <Column
                gap="1"
                paddingX="5"
                paddingY="3"
                borderRadius="3"
                border
                style={{ borderColor: ROI_COLORS.google }}
              >
                {!money.connected && (
                  <Text size="2">
                    The bank is not connected. Set MERCURY_API_TOKEN to a read-only Mercury token.
                  </Text>
                )}
                {money.error && <Text size="2">Mercury could not be read: {money.error}</Text>}
                {data.stale?.map((s: any) => (
                  <Text key={s.source} size="2">
                    {formatMessage(messages.roiStale, {
                      source: sourceNames[s.source] ?? s.source,
                      date: fmtDateTime(s.lastSuccessAt),
                    })}
                  </Text>
                ))}
                {data.spendFxGaps > 0 && (
                  <Text size="2">
                    {formatMessage(messages.roiFxGapsWarning, { n: data.spendFxGaps })}
                  </Text>
                )}
                {data.syncErrors?.map((e: any) => (
                  <Text key={e.source} size="2">
                    {formatMessage(messages.roiSyncFailed, {
                      source: sourceNames[e.source] ?? e.source,
                      message: e.message,
                    })}
                  </Text>
                ))}
              </Column>
            )}

            {hasBank && (
              <>
                <Column gap="2">
                  <Text color="muted">Net in the bank for {periodName}</Text>
                  <Text
                    size="10"
                    weight="bold"
                    style={{
                      color: positive ? ROI_COLORS.positive : ROI_COLORS.negative,
                      lineHeight: 1,
                    }}
                  >
                    {usd(bank.net)}
                  </Text>
                  <Text size="4">
                    {usd(bank.moneyIn)} came in and {usd(bank.moneyOut)} went out.
                  </Text>
                </Column>

                <Row gap="2" wrap="wrap" alignItems="stretch">
                  <Term
                    label="Money in"
                    value={usd(bank.moneyIn)}
                    color={ROI_COLORS.positive}
                    sub="Payouts that reached the bank"
                  />
                  <Op>−</Op>
                  <Term label="Ads" value={usd(bank.ads)} color={ROI_COLORS.meta} dashed />
                  <Op>−</Op>
                  <Term
                    label="Other costs"
                    value={usd(bank.costs)}
                    color={ROI_COLORS.google}
                    dashed
                    sub="Software and services"
                  />
                  <Op>=</Op>
                  <Term
                    label="Net"
                    value={usd(bank.net)}
                    color={positive ? ROI_COLORS.positive : ROI_COLORS.negative}
                  />
                </Row>

                <Grid columns={{ xs: '1fr', md: '1fr 1fr' }} gap="3">
                  <Panel title="Where money came from">
                    <Column gap="3">
                      <VendorList rows={income} empty="Nothing came in." />
                      <SubTotal label="Money in" value={bank.moneyIn} />
                    </Column>
                  </Panel>
                  <Panel title="Where money went">
                    <Column gap="3">
                      <Text color="muted" size="2">
                        Ads
                      </Text>
                      <VendorList rows={ads} empty="No ad charges." />
                      <Text color="muted" size="2">
                        Other costs
                      </Text>
                      <VendorList rows={costs} empty="No other charges." />
                      <SubTotal label="Money out" value={bank.moneyOut} />
                    </Column>
                  </Panel>
                </Grid>

                <Panel title="Coming up in the next month">
                  <Column gap="3">
                    {upcoming.length === 0 ? (
                      <Text color="muted" size="2">
                        No charges expected.
                      </Text>
                    ) : (
                      <Grid columns="1fr auto auto" gap="2" style={{ columnGap: 24 }}>
                        {upcoming.map(u => (
                          <Fragment key={`${u.kind}:${u.name}:${u.date}`}>
                            <Text>{u.name}</Text>
                            <Text color="muted">{upcomingWhen(u)}</Text>
                            <Text align="right">
                              {u.estimate ? '≈ ' : ''}
                              {cents(u.amount)}
                            </Text>
                          </Fragment>
                        ))}
                      </Grid>
                    )}
                    {upcoming.length > 0 && <SubTotal label="Expected" value={upcomingTotal} />}
                    <Text color="muted" size="1">
                      Bills that repeat monthly, plus ad spend not yet charged to the bank.
                    </Text>
                  </Column>
                </Panel>

                {outlook && outlook.lines.length > 0 && (
                  <Panel
                    title={`Outlook for ${formatDate(monthDate(outlook.month), 'MMMM', locale)}`}
                  >
                    <Column gap="4">
                      <Row gap="2" wrap="wrap" alignItems="stretch">
                        <Term
                          label="Money in"
                          value={usd(outlook.moneyIn.likely)}
                          color={ROI_COLORS.positive}
                          sub={`${usd(outlook.moneyIn.low)} to ${usd(outlook.moneyIn.high)}`}
                        />
                        <Op>−</Op>
                        <Term
                          label="Money out"
                          value={usd(outlook.moneyOut.likely)}
                          color={ROI_COLORS.negative}
                          dashed
                          sub={`${usd(outlook.moneyOut.low)} to ${usd(outlook.moneyOut.high)}`}
                        />
                        <Op>=</Op>
                        <Term
                          label="Net"
                          value={usd(outlook.net.likely)}
                          color={
                            outlook.net.likely >= 0 ? ROI_COLORS.positive : ROI_COLORS.negative
                          }
                          sub={`${usd(outlook.net.low)} to ${usd(outlook.net.high)}`}
                        />
                      </Row>
                      <Box overflowX="auto" style={{ width: 0, minWidth: '100%' }}>
                        <Grid
                          columns="minmax(170px,1fr) minmax(220px,2fr) 130px 90px"
                          gap="2"
                          style={{ minWidth: 640, columnGap: 16 }}
                        >
                          <Text color="muted" />
                          <Text color="muted">Based on</Text>
                          <Text color="muted" align="right">
                            Range
                          </Text>
                          <Text color="muted" align="right">
                            Likely
                          </Text>
                          {outlook.lines.map((l: OutlookLine) => (
                            <Fragment key={l.key}>
                              <Text>
                                <Dot
                                  color={
                                    l.side === 'in' ? ROI_COLORS.positive : ROI_COLORS.negative
                                  }
                                  dashed={l.side === 'out'}
                                />
                                {l.label}
                              </Text>
                              <Text color="muted" size="2">
                                {l.note}
                              </Text>
                              <Text align="right" color="muted" wrap="nowrap">
                                {l.range.low === l.range.high
                                  ? ''
                                  : `${usd(l.range.low)} to ${usd(l.range.high)}`}
                              </Text>
                              <Text align="right" weight="bold">
                                {usd(l.side === 'in' ? l.range.likely : -l.range.likely)}
                              </Text>
                            </Fragment>
                          ))}
                        </Grid>
                      </Box>
                      <Text color="muted" size="1">
                        What should reach or leave the bank that month, from renewals due, store
                        payouts, repeating bills and current ad spend. One-off charges are not
                        included.
                        {money.storesConnected ? '' : ' App Store and Google Play are missing.'}
                      </Text>
                    </Column>
                  </Panel>
                )}

                <Panel title="Money in and out by month">
                  <Column gap="4">
                    <Row gap="5" wrap="wrap">
                      <Text size="2">
                        <Dot color={ROI_COLORS.positive} />
                        Money in
                      </Text>
                      <Text size="2">
                        <Dot color={ROI_COLORS.negative} dashed />
                        Money out
                      </Text>
                    </Row>
                    <InOutChart
                      months={chartMonths}
                      band={band}
                      labels={{ moneyIn: 'Money in', moneyOut: 'Money out' }}
                    />
                  </Column>
                </Panel>

                <Panel title="Net by month">
                  <NetChart months={chartMonths} band={band} label="Net" />
                </Panel>
              </>
            )}

            <Panel title={formatMessage(labels.roiFunnelTitle)}>
              <Column gap="3">
                <Row gap="2" alignItems="stretch" wrap="wrap">
                  <Step label={formatMessage(labels.roiVisitedSite)} value={int(p.visitors)} />
                  <Arrow rate={pct(p.trials, p.visitors)} />
                  <Step label={formatMessage(labels.roiStartedTrial)} value={int(p.trials)} />
                  <Arrow rate={pct(p.newCustomers, p.trials)} />
                  <Step
                    label={formatMessage(labels.roiNewPayingCustomers)}
                    value={int(p.newCustomers)}
                  />
                </Row>
                <Text color="muted" size="2">
                  {p.costPerCustomer === null
                    ? formatMessage(messages.roiNoSpendPeriod)
                    : formatMessage(messages.roiCostPerCustomer, {
                        amount: usd(p.costPerCustomer),
                      })}{' '}
                  {formatMessage(messages.roiFunnelNote, {
                    hostname: data.hostname,
                    bots: (data.botCountries ?? []).join(', '),
                  })}
                </Text>
              </Column>
            </Panel>

            <Panel title={formatMessage(labels.roiAllMonths)}>
              <Box overflowX="auto" style={{ width: 0, minWidth: '100%' }}>
                <Grid
                  columns="minmax(150px,1.3fr) repeat(8, minmax(80px,1fr))"
                  gap="3"
                  style={{ minWidth: 880 }}
                >
                  {[
                    formatMessage(labels.roiMonth),
                    'Money in',
                    'Ads',
                    'Other costs',
                    'Net',
                    formatMessage(labels.roiVisitors),
                    formatMessage(labels.roiAppUsers),
                    formatMessage(labels.roiTrials),
                    formatMessage(labels.roiNewPaying),
                  ].map((label, i) => (
                    <Text
                      key={label}
                      color="muted"
                      align={i === 0 ? 'left' : 'right'}
                      wrap="nowrap"
                    >
                      {label}
                    </Text>
                  ))}
                  {shown
                    .slice()
                    .reverse()
                    .map(r => {
                      const inPeriod = selectedMonths.includes(r.month);
                      const b = moneyByMonth.get(r.month);
                      return (
                        <Fragment key={r.month}>
                          <Text weight={inPeriod ? 'bold' : undefined}>{long(r.month)}</Text>
                          <Text align="right">{usd(b?.moneyIn)}</Text>
                          <Text align="right">{usd(b?.ads)}</Text>
                          <Text align="right">{usd(b?.costs)}</Text>
                          <Text
                            align="right"
                            weight="bold"
                            style={{
                              color: (b?.net ?? 0) < 0 ? ROI_COLORS.negative : ROI_COLORS.positive,
                            }}
                          >
                            {usd(b?.net)}
                          </Text>
                          <Text align="right">{int(r.visitors)}</Text>
                          <Text align="right" color="muted">
                            {int(r.appUsers ?? 0)}
                          </Text>
                          <Text align="right">{int(r.trials)}</Text>
                          <Text align="right">{int(r.newCustomers)}</Text>
                        </Fragment>
                      );
                    })}
                </Grid>
              </Box>
            </Panel>

            {hasBank && (
              <Panel title={`Bank transactions, ${periodName}`}>
                <Column gap="3">
                  <Box overflowX="auto" style={{ width: 0, minWidth: '100%' }}>
                    <Grid
                      columns="90px minmax(160px,1fr) 120px 110px"
                      gap="2"
                      style={{ minWidth: 520, columnGap: 16 }}
                    >
                      {shownTxns.map(t => (
                        <Fragment key={t.id}>
                          <Text color="muted">{fmtDay(t.date)}</Text>
                          <Text>
                            {t.link ? (
                              <a href={t.link} target="_blank" rel="noreferrer">
                                {t.name}
                              </a>
                            ) : (
                              t.name
                            )}
                            {t.pending && (
                              <Text color="muted" size="1">
                                {' '}
                                pending
                              </Text>
                            )}
                          </Text>
                          <Text color="muted">{GROUP_NAMES[t.group]}</Text>
                          <Text
                            align="right"
                            style={{ color: t.amount > 0 ? ROI_COLORS.positive : undefined }}
                          >
                            {cents(t.amount)}
                          </Text>
                        </Fragment>
                      ))}
                    </Grid>
                  </Box>
                  {periodTxns.length > TXN_PREVIEW && (
                    <Row>
                      <Button variant="quiet" onPress={() => setShowAllTxns(!showAllTxns)}>
                        {showAllTxns ? 'Show fewer' : `Show all ${periodTxns.length}`}
                      </Button>
                    </Row>
                  )}
                  <Text color="muted" size="1">
                    Transfers between your own accounts are listed but not counted.
                  </Text>
                </Column>
              </Panel>
            )}

            <Row gap="3" alignItems="center" wrap="wrap">
              <Text color="muted" size="2">
                {hasBank &&
                  `Money from the Mercury account, as of ${fmtDateTime(money.asOf)}. Months are UTC. `}
                {data.updatedAt &&
                  formatMessage(messages.roiUpdated, { date: fmtDateTime(data.updatedAt) })}
              </Text>
              <Button variant="quiet" isDisabled={syncing} onPress={runSync}>
                {formatMessage(syncing ? labels.roiSyncing : labels.roiSyncNow)}
              </Button>
            </Row>
          </Column>
        )}
      </LoadingPanel>
    </Column>
  );
}

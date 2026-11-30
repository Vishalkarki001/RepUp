'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import { adminApi, type AdminVisitors } from './api';

const chartConfig = {
  visitors: { label: 'Visitors', color: 'var(--chart-1)' },
  views: { label: 'Page views', color: 'var(--chart-2)' },
} satisfies ChartConfig;

const PERIODS = [
  { days: 7, label: '7 days' },
  { days: 28, label: '28 days' },
  { days: 90, label: '3 months' },
];

const DEVICE_NAMES: Record<string, string> = { mobile: 'Phone', tablet: 'Tablet', desktop: 'Computer' };

const regionNames = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' });
  } catch {
    return null;
  }
})();
const flag = (code: string) => String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)));
const countryName = (code: string | null) => (code ? `${flag(code)}  ${regionNames?.of(code) ?? code}` : 'Unknown');
const n = (v: number) => v.toLocaleString('en-IN');
const pct = (part: number, whole: number) => (whole > 0 ? `${Math.round((part / whole) * 1000) / 10}%` : '—');

/** A list where each row has a soft bar behind it, as long as its share of the top row. */
function BarList({ rows, empty }: { rows: { key: string; label: ReactNode; value: number; title?: string }[]; empty: string }) {
  if (!rows.length) return <p className="py-6 text-center text-sm text-muted-foreground">{empty}</p>;
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="flex flex-col gap-1">
      {rows.map((r) => (
        <li key={r.key} title={r.title} className="relative flex items-center justify-between gap-3 overflow-hidden rounded-md px-2.5 py-1.5 text-sm">
          <span aria-hidden className="absolute inset-y-0 left-0 rounded-md bg-accent" style={{ width: `${Math.max(2, (r.value / max) * 100)}%` }} />
          <span className="relative min-w-0 truncate">{r.label}</span>
          <span className="relative shrink-0 font-medium tabular">{n(r.value)}</span>
        </li>
      ))}
    </ul>
  );
}

function ListCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card className="gap-3">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="px-4">{children}</CardContent>
    </Card>
  );
}

/**
 * Visitors: how many people opened the public pages, where they came from
 * (Google, Instagram…), which country, which pages, and how many went on to
 * sign up and log something. Counted without cookies (see /api/v).
 */
export function AdminVisitors() {
  const [days, setDays] = useState(7);
  const [data, setData] = useState<AdminVisitors | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (d: number) => {
    setLoading(true);
    const res = await adminApi.visitors(d);
    setLoading(false);
    setError(res.error);
    if (res.data) setData(res.data);
  }, []);

  useEffect(() => {
    void load(days);
  }, [load, days]);

  const shown = data && data.days === days ? data : null;
  const daily = useMemo(
    () => (shown?.daily ?? []).map((d) => ({ ...d, label: new Date(d.day + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) })),
    [shown],
  );

  const tiles = [
    { label: 'Visitors', value: shown?.visitors, hint: 'different people (counted once a day)' },
    { label: 'Page views', value: shown?.views, hint: shown ? `${shown.visitors ? (shown.views / shown.visitors).toFixed(1) : 0} pages per visitor` : undefined },
    { label: 'Signed up', value: shown?.signups, hint: 'new accounts in this time' },
    { label: 'Sign-up rate', value: shown ? pct(shown.signups, shown.visitors) : undefined, hint: 'of visitors made an account' },
  ];

  const funnel = shown
    ? [
        { label: 'Visited the site', value: shown.visitors },
        { label: 'Opened log in / sign up', value: shown.login_visitors },
        { label: 'Made an account', value: shown.signups },
        { label: 'Logged a workout, run or food', value: shown.active_signups },
      ]
    : [];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Who visits the public pages, where they come from, and how far they get.</p>
        <div className="flex items-center gap-2">
          <ToggleGroup type="single" variant="outline" size="sm" spacing={0} value={String(days)} onValueChange={(v) => v && setDays(Number(v))} aria-label="Period">
            {PERIODS.map((p) => (
              <ToggleGroupItem key={p.days} value={String(p.days)} className="px-3 text-xs">
                {p.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button variant="outline" size="sm" onClick={() => void load(days)} disabled={loading}>
            <RefreshCw className={cn(loading && 'animate-spin')} /> Refresh
          </Button>
        </div>
      </div>

      {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label} className="gap-1 py-4">
            <CardHeader className="px-4">
              <CardDescription>{t.label}</CardDescription>
              <CardTitle className="text-3xl tabular">{t.value == null ? <Skeleton className="h-8 w-16" /> : typeof t.value === 'number' ? n(t.value) : t.value}</CardTitle>
            </CardHeader>
            {t.hint && <CardContent className="px-4 text-xs text-muted-foreground">{t.hint}</CardContent>}
          </Card>
        ))}
      </div>

      {shown && shown.visitors === 0 && (
        <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
          No visits yet in this time. Visits are counted from the day this was switched on, so check back after sharing your link.
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Visitors per day</CardTitle>
          <CardDescription>People and page views on the public pages (India time)</CardDescription>
        </CardHeader>
        <CardContent className="px-2 sm:px-6">
          {shown ? (
            <ChartContainer config={chartConfig} className="aspect-auto h-[240px] w-full">
              <BarChart data={daily} margin={{ left: 0, right: 8, top: 8 }} accessibilityLayer>
                <CartesianGrid vertical={false} strokeDasharray="3 4" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} fontSize={11} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} fontSize={11} />
                <ChartTooltip cursor={{ fill: 'var(--muted)' }} content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="visitors" fill="var(--color-visitors)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="views" fill="var(--color-views)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ChartContainer>
          ) : (
            <Skeleton className="h-[240px] w-full" />
          )}
        </CardContent>
      </Card>

      <Card className="gap-3">
        <CardHeader>
          <CardTitle>How far they got</CardTitle>
          <CardDescription>From the first visit to using the app (share of visitors)</CardDescription>
        </CardHeader>
        <CardContent className="px-4">
          {shown ? (
            <ol className="flex flex-col gap-2.5">
              {funnel.map((f, i) => (
                <li key={f.label} className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0 truncate">
                      <span className="mr-1.5 text-muted-foreground tabular">{i + 1}.</span>
                      {f.label}
                    </span>
                    <span className="shrink-0 tabular">
                      <b className="font-semibold">{n(f.value)}</b>
                      {i > 0 && <span className="ml-1.5 text-xs text-muted-foreground">{pct(f.value, funnel[0].value)}</span>}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${funnel[0].value ? Math.min(100, (f.value / funnel[0].value) * 100) : 0}%` }} />
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <Skeleton className="h-36 w-full" />
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <ListCard title="Where they came from" description="Visitors by website or app">
          {shown ? <BarList rows={shown.sources.map((s) => ({ key: s.name, label: s.name, value: s.visitors }))} empty="No visits yet." /> : <Skeleton className="h-40 w-full" />}
        </ListCard>
        <ListCard title="Countries" description="Visitors by country">
          {shown ? (
            <BarList rows={shown.countries.map((c) => ({ key: c.code ?? 'unknown', label: countryName(c.code), value: c.visitors }))} empty="No visits yet." />
          ) : (
            <Skeleton className="h-40 w-full" />
          )}
        </ListCard>
        <ListCard title="Top pages" description="Page views, most seen first">
          {shown ? (
            <BarList
              rows={shown.pages.map((p) => ({
                key: p.path,
                label: (
                  <a href={p.path} target="_blank" rel="noreferrer" className="hover:underline">
                    {p.path}
                  </a>
                ),
                value: p.views,
                title: `${n(p.visitors)} visitors`,
              }))}
              empty="No visits yet."
            />
          ) : (
            <Skeleton className="h-40 w-full" />
          )}
        </ListCard>
        <ListCard title="Devices" description="Visitors by device">
          {shown ? (
            <BarList rows={shown.devices.map((d) => ({ key: d.name, label: DEVICE_NAMES[d.name] ?? d.name, value: d.visitors }))} empty="No visits yet." />
          ) : (
            <Skeleton className="h-40 w-full" />
          )}
        </ListCard>
      </div>

      <p className="text-xs text-muted-foreground">
        Counted without cookies and without storing anyone’s IP address. Bots, and people whose ad-blocker stops the count, aren’t included, so the real
        number is a little higher. Tip: add <code className="rounded bg-muted px-1 whitespace-nowrap">?from=insta</code> (or whatsapp, reddit…) to links you share and they show
        up here by name.
      </p>
    </div>
  );
}

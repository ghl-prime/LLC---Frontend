'use client';

import { type ReactNode, useEffect, useMemo, useState } from 'react';

import { Activity, ArrowDown, Bot, Clock, Eye, Info, MousePointerClick, RefreshCw, Users } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { fieldClasses } from '@/components/ui/input';
import {
    ANALYTICS_BASE,
    type AnalyticsRealtime,
    type AnalyticsReport,
    CHANNEL_LABEL,
    type Channel,
    type CrawlerReport,
    type ExportKind,
    type RangeParams,
    type SeriesPoint
} from '@/lib/admin-api/analytics';
import { downloadFile, errorMessage } from '@/lib/admin-api/client';
import { useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { Badge, Card, CardHeader, EmptyState, ErrorState, PageHeader, Skeleton, Tabs } from '../ui';

/* ------------------------------------------------------------------ helpers */

const nf = new Intl.NumberFormat('en-GB');
const fmt = (value: number) => nf.format(value);
const pct = (value: number) => `${Math.round(value * 1000) / 10}%`;
export const formatDuration = (ms: number | null | undefined): string => {
    if (!ms) return '0s';
    const seconds = Math.round(ms / 1000);
    return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
};

const UNIQUE_HINT =
    'Unique visitors: distinct people who viewed the page. Opening it again counts as a view, not a new visitor. Visitors are identified without cookies and the id changes daily, so over several days a returning person counts once per day.';
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

function Change({ value, invert = false }: Readonly<{ value: number | null; invert?: boolean }>) {
    if (value === null) return <span className='text-ink-muted'>no previous data</span>;
    const good = invert ? value < 0 : value > 0;
    const flat = Math.abs(value) < 0.005;
    return (
        <span className={cn('font-medium', flat ? 'text-ink-muted' : good ? 'text-success' : 'text-crimson')}>
            {value > 0 ? '+' : ''}
            {pct(value)} <span className='font-normal text-ink-muted'>vs previous period</span>
        </span>
    );
}

function Metric({
    label,
    value,
    change,
    icon: Icon,
    invert
}: Readonly<{ label: string; value: string; change: number | null; icon: typeof Users; invert?: boolean }>) {
    return (
        <Card className='p-5'>
            <div className='flex items-start justify-between gap-3'>
                <p className='type-small font-medium text-ink-muted'>{label}</p>
                <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy'>
                    <Icon className='size-[18px]' aria-hidden='true' />
                </span>
            </div>
            <p className='mt-2 font-poppins text-3xl leading-9 font-semibold text-navy'>{value}</p>
            <p className='mt-1 text-xs'>
                <Change value={change} invert={invert} />
            </p>
        </Card>
    );
}

/* ------------------------------------------------------------------ chart */

type SeriesKey = 'visitors' | 'pageviews';

/** Single-series SVG bar chart with a hover tooltip (no chart library). */
function BarChart({
    points,
    metric,
    hourly
}: Readonly<{ points: { key: string; value: number }[]; metric: string; hourly: boolean }>) {
    const [hover, setHover] = useState<number | null>(null);
    const width = 800;
    const height = 220;
    const pad = { top: 12, right: 8, bottom: 24, left: 36 };
    const max = Math.max(1, ...points.map((p) => p.value));
    const niceMax = max <= 5 ? max : Math.ceil(max / 5) * 5;
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const slot = plotW / Math.max(points.length, 1);
    const barW = Math.max(1, Math.min(28, slot - 2));
    const ticks = [0, niceMax / 2, niceMax];
    const label = (key: string) => (hourly ? `${key.slice(5, 10)} ${key.slice(11, 16)}` : key.slice(5));
    const labelEvery = Math.ceil(points.length / 8);
    const active = hover === null ? null : points[hover];

    return (
        <div className='relative'>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className='h-auto w-full'
                role='img'
                aria-label={`${metric} per ${hourly ? 'hour' : 'day'}`}
                onMouseLeave={() => setHover(null)}>
                {ticks.map((t) => {
                    const y = pad.top + plotH - (t / niceMax) * plotH;
                    return (
                        <g key={t}>
                            <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} className='stroke-dash-line' />
                            <text x={pad.left - 6} y={y + 4} textAnchor='end' className='fill-ink-muted text-[11px]'>
                                {fmt(Math.round(t))}
                            </text>
                        </g>
                    );
                })}
                {points.map((p, i) => {
                    const h = (p.value / niceMax) * plotH;
                    const x = pad.left + i * slot + (slot - barW) / 2;
                    const y = pad.top + plotH - h;
                    const r = Math.min(4, barW / 2, h);
                    return (
                        <g key={p.key} onMouseEnter={() => setHover(i)}>
                            <rect x={pad.left + i * slot} y={pad.top} width={slot} height={plotH} fill='transparent' />
                            {h > 0 ? (
                                <path
                                    d={`M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + barW - r} Q${x + barW},${y} ${x + barW},${y + r} V${y + h} Z`}
                                    className={cn(hover === i ? 'fill-coral' : 'fill-navy')}
                                />
                            ) : null}
                            {i % labelEvery === 0 ? (
                                <text
                                    x={pad.left + i * slot + slot / 2}
                                    y={height - 6}
                                    textAnchor='middle'
                                    className='fill-ink-muted text-[11px]'>
                                    {label(p.key)}
                                </text>
                            ) : null}
                        </g>
                    );
                })}
            </svg>
            {active ? (
                <div className='pointer-events-none absolute top-0 right-0 rounded-lg border border-dash-line bg-surface px-3 py-2 text-xs shadow-card'>
                    <p className='text-ink-muted'>{hourly ? active.key.replace('T', ' ') : active.key}</p>
                    <p className='font-semibold text-ink'>
                        {fmt(active.value)} {metric.toLowerCase()}
                    </p>
                </div>
            ) : null}
        </div>
    );
}

/* ------------------------------------------------------------------ tables */

interface Column<T> {
    header: string;
    cell: (row: T) => ReactNode;
    align?: 'right';
    /** Explains the column in a tooltip on the header. */
    hint?: string;
    /** Makes the header a sort button (descending); the value to sort by. */
    sortValue?: (row: T) => number | null;
    /** Hide below the md breakpoint. */
    hideOnMobile?: boolean;
}

function Table<T>({
    rows,
    columns,
    rowKey,
    empty = 'No data for this period yet.'
}: Readonly<{ rows: T[]; columns: Column<T>[]; rowKey: (row: T, index: number) => string; empty?: string }>) {
    const [sortBy, setSortBy] = useState<string | null>(null);
    const sorted = useMemo(() => {
        const column = columns.find((c) => c.header === sortBy);
        if (!column?.sortValue) return rows;
        const value = column.sortValue;
        return [...rows].sort((x, y) => (value(y) ?? -1) - (value(x) ?? -1));
    }, [rows, columns, sortBy]);
    if (!rows.length) return <p className='px-5 py-6 type-small text-ink-muted'>{empty}</p>;
    return (
        <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
                <thead>
                    <tr className='border-b border-dash-line text-left text-xs text-ink-muted'>
                        {columns.map((c) => (
                            <th
                                key={c.header}
                                title={c.hint}
                                className={cn(
                                    'px-5 py-2 font-medium',
                                    c.align === 'right' && 'text-right',
                                    c.hideOnMobile && 'hidden md:table-cell'
                                )}>
                                {c.sortValue ? (
                                    <button
                                        type='button'
                                        onClick={() => setSortBy(sortBy === c.header ? null : c.header)}
                                        className={cn(
                                            'inline-flex items-center gap-1 whitespace-nowrap hover:text-ink',
                                            sortBy === c.header && 'text-ink'
                                        )}>
                                        {c.header}
                                        {c.hint ? <Info className='size-3' aria-hidden /> : null}
                                        {sortBy === c.header ? <ArrowDown className='size-3' aria-hidden /> : null}
                                    </button>
                                ) : (
                                    <span className='inline-flex items-center gap-1 whitespace-nowrap'>
                                        {c.header}
                                        {c.hint ? <Info className='size-3' aria-hidden /> : null}
                                    </span>
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sorted.map((row, i) => (
                        <tr key={rowKey(row, i)} className='border-b border-dash-line/60 last:border-0'>
                            {columns.map((c) => (
                                <td
                                    key={c.header}
                                    className={cn(
                                        'px-5 py-2 text-ink',
                                        c.align === 'right' && 'text-right whitespace-nowrap tabular-nums',
                                        c.hideOnMobile && 'hidden md:table-cell'
                                    )}>
                                    {c.cell(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/** Name + proportional bar, used for breakdown lists. */
function ShareList({
    rows,
    highlight
}: Readonly<{ rows: { name: string; value: number; tag?: ReactNode; strong?: boolean }[]; highlight?: boolean }>) {
    const total = rows.reduce((sum, r) => sum + r.value, 0);
    if (!rows.length) return <p className='px-5 py-6 type-small text-ink-muted'>No data for this period yet.</p>;
    return (
        <ul className='space-y-3 px-5 py-4'>
            {rows.map((r) => (
                <li key={r.name}>
                    <div className='flex items-center justify-between gap-3 text-sm'>
                        <span
                            className={cn(
                                'flex min-w-0 items-center gap-2 truncate text-ink',
                                r.strong && 'font-semibold'
                            )}>
                            {r.name}
                            {r.tag}
                        </span>
                        <span className='shrink-0 text-ink-muted tabular-nums'>
                            {fmt(r.value)} · {total ? pct(r.value / total) : '0%'}
                        </span>
                    </div>
                    <div className='mt-1 h-1.5 rounded-full bg-surface-soft'>
                        <div
                            className={cn('h-1.5 rounded-full', highlight && r.strong ? 'bg-coral' : 'bg-navy')}
                            style={{ width: `${total ? Math.max(2, (r.value / total) * 100) : 0}%` }}
                        />
                    </div>
                </li>
            ))}
        </ul>
    );
}

/* ------------------------------------------------------------------ realtime */

function Realtime() {
    const { data, refetch } = useQuery<AnalyticsRealtime>(`${ANALYTICS_BASE}/realtime`);
    useEffect(() => {
        const id = setInterval(refetch, 30_000);
        return () => clearInterval(id);
    }, [refetch]);
    return (
        <Card>
            <CardHeader
                title={
                    <span className='flex items-center gap-2'>
                        <span className='relative flex size-2.5'>
                            <span className='absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60' />
                            <span className='relative inline-flex size-2.5 rounded-full bg-success' />
                        </span>
                        Right now
                    </span>
                }
                description='Visitors active in the last 5 minutes (refreshes every 30s)'
            />
            <div className='px-5 py-4'>
                <p className='font-poppins text-4xl font-semibold text-navy'>{data ? fmt(data.activeVisitors) : '–'}</p>
                <p className='type-small text-ink-muted'>
                    {data ? `${fmt(data.pageviewsLast30Minutes)} pageviews in the last 30 minutes` : 'Loading…'}
                </p>
                {data?.pages.length ? (
                    <ul className='mt-3 space-y-1 text-sm'>
                        {data.pages.slice(0, 6).map((p) => (
                            <li key={p.path} className='flex justify-between gap-3'>
                                <span className='truncate text-ink'>{p.path}</span>
                                <span className='text-ink-muted tabular-nums'>{p.visitors}</span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </Card>
    );
}

/* ------------------------------------------------------------------ crawlers */

const CATEGORY_LABEL: Record<string, string> = {
    ai_training: 'AI training',
    ai_search: 'AI search',
    ai_user: 'AI user fetch',
    search: 'Search engine',
    social: 'Link preview'
};

function Crawlers({ params }: Readonly<{ params: RangeParams }>) {
    const { data, loading, error, refetch } = useQuery<CrawlerReport>(`${ANALYTICS_BASE}/crawlers`, {
        ...params,
        limit: 20
    });
    if (error) return <ErrorState message={error.message} onRetry={refetch} />;
    if (loading || !data) return <Skeleton className='h-64 rounded-xl' />;
    return (
        <div className='space-y-4'>
            {!data.ingestConfigured ? (
                <Card className='border-warning/40 bg-warning-soft p-4 text-sm text-ink'>
                    Crawler logging is not configured: set the same ANALYTICS_INGEST_SECRET in the backend and the
                    website environment.
                </Card>
            ) : null}
            <div className='grid gap-4 sm:grid-cols-2'>
                <Metric label='AI crawler requests' value={fmt(data.aiTotal)} change={null} icon={Bot} />
                <Metric label='All crawler requests' value={fmt(data.total)} change={null} icon={Activity} />
            </div>
            <Card>
                <CardHeader title='Crawler requests per day' description='All known AI and search crawlers' />
                <div className='px-3 py-3'>
                    <BarChart
                        points={data.byDay.map((d) => ({ key: d.key, value: d.hits }))}
                        metric='Requests'
                        hourly={false}
                    />
                </div>
            </Card>
            <div className='grid gap-4 xl:grid-cols-2'>
                <Card>
                    <CardHeader title='By crawler' />
                    <Table
                        rows={data.byBot}
                        rowKey={(r) => r.bot}
                        columns={[
                            {
                                header: 'Crawler',
                                cell: (r) => (
                                    <span className='flex items-center gap-2'>
                                        {r.bot}
                                        {r.ai ? <Badge tone='coral'>AI</Badge> : null}
                                    </span>
                                )
                            },
                            { header: 'Type', cell: (r) => CATEGORY_LABEL[r.category] ?? r.category },
                            { header: 'Requests', cell: (r) => fmt(r.hits), align: 'right' },
                            {
                                header: 'Last seen',
                                cell: (r) => new Date(r.lastSeen).toLocaleDateString('en-GB'),
                                align: 'right'
                            }
                        ]}
                    />
                </Card>
                <Card>
                    <CardHeader title='Most crawled pages' />
                    <Table
                        rows={data.byPath}
                        rowKey={(r) => r.path}
                        columns={[
                            {
                                header: 'Page',
                                cell: (r) => (
                                    <span className='block max-w-[18rem] truncate' title={r.bots.join(', ')}>
                                        {r.path}
                                    </span>
                                )
                            },
                            { header: 'AI', cell: (r) => fmt(r.aiHits), align: 'right' },
                            { header: 'All', cell: (r) => fmt(r.hits), align: 'right' }
                        ]}
                    />
                </Card>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ screen */

type Preset = '7' | '30' | '90' | 'custom';
type View = 'traffic' | 'crawlers';

export default function AnalyticsScreen() {
    const [preset, setPreset] = useState<Preset>('30');
    const [from, setFrom] = useState(() => isoDay(new Date(Date.now() - 29 * 86_400_000)));
    const [to, setTo] = useState(() => isoDay(new Date()));
    const [view, setView] = useState<View>('traffic');
    const [metric, setMetric] = useState<SeriesKey>('visitors');
    const [exporting, setExporting] = useState(false);

    const params: RangeParams = preset === 'custom' ? { from, to } : { days: Number(preset) };
    const { data, loading, error, refetch } = useQuery<AnalyticsReport>(
        view === 'traffic' ? `${ANALYTICS_BASE}/report` : null,
        { ...params, limit: 10 }
    );

    const exportCsv = async (kind: ExportKind) => {
        setExporting(true);
        try {
            await downloadFile(`${ANALYTICS_BASE}/export`, `analytics-${kind}.csv`, { ...params, kind });
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setExporting(false);
        }
    };

    const ov = data?.overview;
    const series: SeriesPoint[] = data?.timeseries.points ?? [];
    const aiNames = new Set(data?.sources.aiAssistants.map((s) => s.name) ?? []);

    return (
        <>
            <PageHeader
                title='Website Analytics'
                subtitle='Cookieless, privacy-friendly visitor statistics for the public website. No personal data or cookies are stored.'
                actions={
                    <>
                        <select
                            aria-label='Export CSV'
                            value=''
                            disabled={exporting}
                            onChange={(e) => {
                                if (e.target.value) void exportCsv(e.target.value as ExportKind);
                            }}
                            className={cn(fieldClasses, 'h-9 w-auto pr-8')}>
                            <option value=''>Export CSV…</option>
                            <option value='daily'>Daily totals</option>
                            <option value='pages'>Top pages</option>
                            <option value='sources'>Sources</option>
                            <option value='crawlers'>Crawlers</option>
                        </select>
                        <Button size='dash' variant='outline' onClick={refetch} aria-label='Refresh'>
                            <RefreshCw className='size-4' aria-hidden='true' />
                        </Button>
                    </>
                }
            />

            <div className='mb-5 flex flex-wrap items-center gap-3'>
                <Tabs<Preset>
                    value={preset}
                    onChange={setPreset}
                    items={[
                        { value: '7', label: '7 days' },
                        { value: '30', label: '30 days' },
                        { value: '90', label: '90 days' },
                        { value: 'custom', label: 'Custom' }
                    ]}
                />
                {preset === 'custom' ? (
                    <div className='flex flex-wrap items-center gap-2 text-sm'>
                        <input
                            type='date'
                            aria-label='From'
                            value={from}
                            max={to}
                            onChange={(e) => e.target.value && setFrom(e.target.value)}
                            className={cn(fieldClasses, 'h-10 w-auto')}
                        />
                        <span className='text-ink-muted'>to</span>
                        <input
                            type='date'
                            aria-label='To'
                            value={to}
                            min={from}
                            max={isoDay(new Date())}
                            onChange={(e) => e.target.value && setTo(e.target.value)}
                            className={cn(fieldClasses, 'h-10 w-auto')}
                        />
                    </div>
                ) : null}
                <Tabs<View>
                    className='ml-auto'
                    value={view}
                    onChange={setView}
                    items={[
                        { value: 'traffic', label: 'Visitors' },
                        { value: 'crawlers', label: 'AI crawlers' }
                    ]}
                />
            </div>

            {view === 'crawlers' ? (
                <Crawlers params={params} />
            ) : error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading || !data || !ov ? (
                <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                    {Array.from({ length: 6 }, (_, i) => (
                        <Skeleton key={i} className='h-28 rounded-xl' />
                    ))}
                </div>
            ) : (
                <div className='space-y-4'>
                    {!data.enabled ? (
                        <Card className='border-warning/40 bg-warning-soft p-4 text-sm text-ink'>
                            Analytics collection is switched off (ANALYTICS_ENABLED=false). Existing data is still
                            shown.
                        </Card>
                    ) : null}
                    <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                        <Metric
                            label='Visitors'
                            value={fmt(ov.current.visitors)}
                            change={ov.change.visitors}
                            icon={Users}
                        />
                        <Metric
                            label='Pageviews'
                            value={fmt(ov.current.pageviews)}
                            change={ov.change.pageviews}
                            icon={Eye}
                        />
                        <Metric
                            label='Sessions'
                            value={fmt(ov.current.sessions)}
                            change={ov.change.sessions}
                            icon={Activity}
                        />
                        <Metric
                            label='Views per session'
                            value={ov.current.viewsPerSession.toFixed(2)}
                            change={ov.change.viewsPerSession}
                            icon={MousePointerClick}
                        />
                        <Metric
                            label='Bounce rate'
                            value={pct(ov.current.bounceRate)}
                            change={ov.change.bounceRate}
                            icon={Activity}
                            invert
                        />
                        <Metric
                            label='Avg. engagement time'
                            value={formatDuration(ov.current.avgEngagementMs)}
                            change={ov.change.avgEngagementMs}
                            icon={Clock}
                        />
                    </div>

                    <div className='grid gap-4 xl:grid-cols-[1fr_320px]'>
                        <Card>
                            <CardHeader
                                title={metric === 'visitors' ? 'Visitors' : 'Pageviews'}
                                description={`Per ${data.timeseries.interval} (UTC)`}
                                actions={
                                    <Tabs<SeriesKey>
                                        value={metric}
                                        onChange={setMetric}
                                        items={[
                                            { value: 'visitors', label: 'Visitors' },
                                            { value: 'pageviews', label: 'Pageviews' }
                                        ]}
                                    />
                                }
                            />
                            <div className='px-3 py-3'>
                                {ov.current.pageviews ? (
                                    <BarChart
                                        points={series.map((p) => ({ key: p.key, value: p[metric] }))}
                                        metric={metric === 'visitors' ? 'Visitors' : 'Pageviews'}
                                        hourly={data.timeseries.interval === 'hour'}
                                    />
                                ) : (
                                    <EmptyState
                                        title='No visits recorded yet'
                                        description='Visits appear here once the public website tracker sends data.'
                                    />
                                )}
                            </div>
                        </Card>
                        <Realtime />
                    </div>

                    <div className='grid gap-4 xl:grid-cols-2'>
                        <Card>
                            <CardHeader title='Top pages' />
                            <Table
                                rows={data.pages}
                                rowKey={(r) => r.path}
                                columns={[
                                    {
                                        header: 'Page',
                                        cell: (r) => (
                                            <span className='block max-w-[20rem] truncate' title={r.title ?? r.path}>
                                                {r.path}
                                            </span>
                                        )
                                    },
                                    {
                                        header: 'Views',
                                        cell: (r) => fmt(r.pageviews),
                                        align: 'right',
                                        sortValue: (r) => r.pageviews,
                                        hint: 'Views: every page load, reloads and revisits included.'
                                    },
                                    {
                                        header: 'Unique visitors',
                                        cell: (r) => fmt(r.uniqueVisitors ?? r.visitors),
                                        align: 'right',
                                        sortValue: (r) => r.uniqueVisitors ?? r.visitors,
                                        hint: UNIQUE_HINT
                                    },
                                    {
                                        header: 'Unique views',
                                        cell: (r) => fmt(r.uniquePageviews ?? r.pageviews),
                                        align: 'right',
                                        hideOnMobile: true,
                                        sortValue: (r) => r.uniquePageviews ?? r.pageviews,
                                        hint: 'Unique views: a page counted once per visit (session), however often it was opened in that visit.'
                                    },
                                    {
                                        header: 'Avg. time',
                                        cell: (r) => formatDuration(r.avgTimeMs),
                                        align: 'right',
                                        sortValue: (r) => r.avgTimeMs,
                                        hint: 'Average time the page was visible, from engagement pings.'
                                    }
                                ]}
                            />
                            <p className='px-5 pb-4 type-small text-ink-muted'>
                                Per-page unique visitors are not additive: one person viewing three pages counts once
                                on each. The site total in the cards above counts them once.
                            </p>
                        </Card>
                        <Card>
                            <CardHeader title='Traffic sources' description='Sessions by channel' />
                            <ShareList
                                highlight
                                rows={data.sources.channels.map((c) => ({
                                    name: CHANNEL_LABEL[c.channel] ?? c.channel,
                                    value: c.sessions,
                                    strong: c.channel === 'ai',
                                    tag: c.channel === 'ai' ? <Badge tone='coral'>AI</Badge> : undefined
                                }))}
                            />
                        </Card>
                        <Card>
                            <CardHeader title='Sources' description='AI assistants are highlighted' />
                            <Table
                                rows={data.sources.sources}
                                rowKey={(r, i) => `${r.channel}-${r.name}-${i}`}
                                columns={[
                                    {
                                        header: 'Source',
                                        cell: (r) => (
                                            <span
                                                className={cn(
                                                    'flex items-center gap-2',
                                                    r.channel === 'ai' && 'font-semibold'
                                                )}>
                                                {r.name}
                                                {r.channel === 'ai' ? <Badge tone='coral'>AI</Badge> : null}
                                            </span>
                                        )
                                    },
                                    {
                                        header: 'Channel',
                                        cell: (r) => CHANNEL_LABEL[r.channel as Channel] ?? r.channel
                                    },
                                    { header: 'Sessions', cell: (r) => fmt(r.sessions), align: 'right' }
                                ]}
                            />
                        </Card>
                        <Card>
                            <CardHeader title='Referrers' />
                            <Table
                                rows={data.referrers}
                                rowKey={(r) => r.host}
                                columns={[
                                    {
                                        header: 'Website',
                                        cell: (r) => (
                                            <span className='flex items-center gap-2'>
                                                {r.host}
                                                {aiNames.has(r.name ?? '') || r.channel === 'ai' ? (
                                                    <Badge tone='coral'>AI</Badge>
                                                ) : null}
                                            </span>
                                        )
                                    },
                                    { header: 'Sessions', cell: (r) => fmt(r.sessions), align: 'right' }
                                ]}
                            />
                        </Card>
                        <Card>
                            <CardHeader title='Entry pages' description='Where visits start' />
                            <Table
                                rows={data.entryPages}
                                rowKey={(r) => r.path}
                                columns={[
                                    {
                                        header: 'Page',
                                        cell: (r) => <span className='block max-w-[20rem] truncate'>{r.path}</span>
                                    },
                                    {
                                        header: 'Sessions',
                                        cell: (r) => fmt(r.sessions),
                                        align: 'right',
                                        sortValue: (r) => r.sessions,
                                        hint: 'Visits that started on this page.'
                                    },
                                    {
                                        header: 'Unique visitors',
                                        cell: (r) => fmt(r.uniqueVisitors ?? r.visitors),
                                        align: 'right',
                                        sortValue: (r) => r.uniqueVisitors ?? r.visitors,
                                        hint: 'Distinct visitors who entered the site on this page. ' + UNIQUE_HINT
                                    }
                                ]}
                            />
                        </Card>
                        <Card>
                            <CardHeader title='Countries' description='From the hosting proxy header when available' />
                            <ShareList
                                rows={data.countries.map((c) => ({ name: c.country ?? 'Unknown', value: c.sessions }))}
                            />
                        </Card>
                    </div>

                    <div className='grid gap-4 md:grid-cols-3'>
                        {(
                            [
                                ['devices', 'Devices'],
                                ['browsers', 'Browsers'],
                                ['os', 'Operating systems']
                            ] as const
                        ).map(([key, title]) => (
                            <Card key={key}>
                                <CardHeader title={title} />
                                <ShareList
                                    rows={data.tech[key].map((r) => ({
                                        name: r.name.charAt(0).toUpperCase() + r.name.slice(1),
                                        value: r.sessions
                                    }))}
                                />
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

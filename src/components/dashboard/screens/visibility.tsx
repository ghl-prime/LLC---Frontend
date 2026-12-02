'use client';

import { type FormEvent, useEffect, useMemo, useState } from 'react';

import {
    Activity,
    CalendarClock,
    CircleCheck,
    CircleX,
    History,
    ListChecks,
    Pause,
    Pencil,
    Play,
    Plus,
    Radar,
    Sparkles,
    Square,
    Target,
    Trophy
} from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, errorMessage } from '@/lib/admin-api/client';
import { useQuery } from '@/lib/admin-api/use-query';
import {
    ACTIVE_RUN_STATUSES,
    type AutoProviderId,
    type CompetitorsReport,
    type LatestReport,
    MANUAL_PROVIDERS,
    type ManualProviderId,
    PROVIDER_LABEL,
    type ProviderId,
    type ProviderStatuses,
    type QuestionHistory,
    type RunStatus,
    type TrendsReport,
    type VisibilityOverview,
    type VisibilityQuestion,
    type VisibilityRun,
    type VisibilitySchedule,
    visibilityApi,
    visibilityPaths
} from '@/lib/admin-api/visibility';
import { cn } from '@/lib/utils';

import { useConfirm } from '../confirm';
import { ConnectionsTab } from './visibility-connections';
import { Drawer, Modal } from '../drawer';
import { CheckField, SelectField, SwitchField, TagsField, TextAreaField, TextField } from '../fields';
import {
    Badge,
    Card,
    CardHeader,
    EmptyState,
    ErrorState,
    FilterSelect,
    ListSkeleton,
    PageHeader,
    SearchInput,
    Skeleton,
    Spinner,
    StatCard,
    Tabs,
    type Tone,
    Toolbar,
    formatDate
} from '../ui';

type Tab = 'overview' | 'questions' | 'runs' | 'providers' | 'connections' | 'manual';

const TABS: { value: Tab; label: string }[] = [
    { value: 'overview', label: 'Overview' },
    { value: 'questions', label: 'Questions' },
    { value: 'runs', label: 'Runs' },
    { value: 'providers', label: 'Providers & schedule' },
    { value: 'connections', label: 'Connections' },
    { value: 'manual', label: 'Manual entry' }
];

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const pct = (value: number | null | undefined): string =>
    value === null || value === undefined ? 'n/a' : `${Math.round(value * 1000) / 10}%`;

const providerLabel = (id: ProviderId | null | undefined): string => (id ? (PROVIDER_LABEL[id] ?? id) : 'General');

const RUN_TONE: Record<RunStatus, Tone> = {
    queued: 'navy',
    running: 'navy',
    paused: 'warning',
    completed: 'success',
    failed: 'danger',
    interrupted: 'warning',
    cancelled: 'neutral'
};

function RunStatusBadge({ status }: Readonly<{ status: RunStatus }>) {
    return <Badge tone={RUN_TONE[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
}

/* ================================================================== screen */

export default function VisibilityScreen() {
    const [tab, setTab] = useState<Tab>('overview');
    return (
        <div>
            <PageHeader
                title='AI Visibility'
                subtitle='Track whether London Language Club is mentioned when customer-style questions are put to AI assistants and search engines.'
            />
            <Tabs value={tab} onChange={setTab} items={TABS} className='mb-6' />
            {tab === 'overview' ? <OverviewTab onNavigate={setTab} /> : null}
            {tab === 'questions' ? <QuestionsTab /> : null}
            {tab === 'runs' ? <RunsTab /> : null}
            {tab === 'providers' ? <ProvidersTab /> : null}
            {tab === 'connections' ? <ConnectionsTab /> : null}
            {tab === 'manual' ? <ManualTab /> : null}
        </div>
    );
}

/* ================================================================ overview */

function OverviewTab({ onNavigate }: Readonly<{ onNavigate: (tab: Tab) => void }>) {
    const overview = useQuery<VisibilityOverview>(visibilityPaths.overview);
    const latest = useQuery<LatestReport>(visibilityPaths.latest);
    const trends = useQuery<TrendsReport>(visibilityPaths.trends, { weeks: 12 });
    const competitors = useQuery<CompetitorsReport>(visibilityPaths.competitors, { limit: 10 });

    if (overview.error) return <ErrorState message={errorMessage(overview.error)} onRetry={overview.refetch} />;
    if (!overview.data) {
        return (
            <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                {Array.from({ length: 4 }, (_, i) => (
                    <Skeleton key={i} className='h-32 rounded-xl' />
                ))}
            </div>
        );
    }
    const o = overview.data;

    return (
        <div className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                <StatCard
                    label='Mention rate'
                    value={pct(o.overall.mentionRate)}
                    hint={`${o.overall.mentions} of ${o.overall.checks} answer checks`}
                    icon={Target}
                    tone='coral'
                />
                <StatCard
                    label='Share of voice'
                    value={pct(o.overall.shareOfVoice)}
                    hint='Us vs competitors named in answers'
                    icon={Radar}
                />
                <StatCard
                    label='Active questions'
                    value={o.questions.active}
                    hint={`${o.questions.total} tracked in total`}
                    icon={ListChecks}
                    tone='success'
                />
                <StatCard
                    label='Last checked'
                    value={<span className='text-xl'>{formatDate(o.lastCheckedAt, true)}</span>}
                    hint={
                        o.lastRun ? (
                            <span className='inline-flex items-center gap-1.5'>
                                Last run <RunStatusBadge status={o.lastRun.status} />
                            </span>
                        ) : (
                            'No runs yet'
                        )
                    }
                    icon={Activity}
                />
            </div>

            {o.questions.total === 0 ? (
                <EmptyState
                    title='No questions tracked yet'
                    description='Add the questions customers ask, or start with the starter set.'
                    icon={Sparkles}
                    action={
                        <Button size='dash' onClick={() => onNavigate('questions')}>
                            Go to questions
                        </Button>
                    }
                />
            ) : null}

            <Card>
                <CardHeader
                    title='By provider'
                    description='Average position is per provider only (a list rank, organic rank and Search Console position are not comparable).'
                />
                {o.byProvider.length === 0 ? (
                    <p className='px-5 py-6 type-small text-ink-muted'>
                        No results yet. Start a run or add a manual result.
                    </p>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full min-w-[560px] text-sm'>
                            <thead className='bg-surface-soft text-left text-xs font-medium text-ink-muted'>
                                <tr>
                                    <th className='px-5 py-2.5'>Provider</th>
                                    <th className='px-3 py-2.5'>Checks</th>
                                    <th className='px-3 py-2.5'>Mentions</th>
                                    <th className='px-3 py-2.5'>Mention rate</th>
                                    <th className='px-3 py-2.5'>Share of voice</th>
                                    <th className='px-3 py-2.5'>Avg position</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-dash-line'>
                                {o.byProvider.map((p) => (
                                    <tr key={p.provider}>
                                        <td className='px-5 py-2.5 font-medium text-ink'>
                                            {providerLabel(p.provider)}
                                            {p.kind === 'search_console' ? (
                                                <Badge className='ml-2'>Impressions</Badge>
                                            ) : null}
                                        </td>
                                        <td className='px-3 py-2.5'>{p.checks}</td>
                                        <td className='px-3 py-2.5'>{p.mentions}</td>
                                        <td className='px-3 py-2.5'>{pct(p.mentionRate)}</td>
                                        <td className='px-3 py-2.5'>{pct(p.shareOfVoice)}</td>
                                        <td className='px-3 py-2.5'>
                                            {p.averagePositionDisplay}
                                            {p.positionSamples > 0 ? (
                                                <span className='text-xs text-ink-muted'> ({p.positionSamples})</span>
                                            ) : null}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            <div className='grid gap-6 xl:grid-cols-3'>
                <Card className='xl:col-span-2'>
                    <CardHeader title='Weekly mention rate' description='Last 12 weeks, answer sources only' />
                    <div className='p-5'>
                        {trends.error ? (
                            <ErrorState message={errorMessage(trends.error)} onRetry={trends.refetch} />
                        ) : !trends.data ? (
                            <Skeleton className='h-40' />
                        ) : (
                            <TrendBars report={trends.data} />
                        )}
                    </div>
                </Card>
                <Card>
                    <CardHeader
                        title='Top competitors'
                        description={
                            competitors.data ? `Across ${competitors.data.basedOnChecks} latest checks` : undefined
                        }
                    />
                    <div className='p-5'>
                        {competitors.error ? (
                            <ErrorState message={errorMessage(competitors.error)} onRetry={competitors.refetch} />
                        ) : !competitors.data ? (
                            <ListSkeleton rows={4} />
                        ) : competitors.data.competitors.length === 0 ? (
                            <p className='type-small text-ink-muted'>No competitors recorded yet.</p>
                        ) : (
                            <ol className='space-y-2'>
                                {competitors.data.competitors.map((c, i) => {
                                    const max = competitors.data?.competitors[0]?.count ?? 1;
                                    return (
                                        <li key={`${c.name}-${c.domain ?? ''}`} className='text-sm'>
                                            <div className='flex items-center justify-between gap-2'>
                                                <span className='min-w-0 truncate text-ink'>
                                                    <span className='mr-1.5 text-ink-muted'>{i + 1}.</span>
                                                    {c.name}
                                                    {c.domain && c.domain !== c.name ? (
                                                        <span className='ml-1 text-xs text-ink-muted'>{c.domain}</span>
                                                    ) : null}
                                                </span>
                                                <span className='shrink-0 font-medium text-navy'>{c.count}</span>
                                            </div>
                                            <div className='mt-1 h-1.5 rounded-full bg-surface-soft'>
                                                <div
                                                    className='h-1.5 rounded-full bg-coral'
                                                    style={{ width: `${(c.count / max) * 100}%` }}
                                                />
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        )}
                    </div>
                </Card>
            </div>

            <Card>
                <CardHeader
                    title='Latest visibility matrix'
                    description='Most recent check per question and provider. Position shown as #n when it could be determined.'
                />
                {latest.error ? (
                    <div className='p-5'>
                        <ErrorState message={errorMessage(latest.error)} onRetry={latest.refetch} />
                    </div>
                ) : !latest.data ? (
                    <div className='p-5'>
                        <ListSkeleton rows={3} />
                    </div>
                ) : (
                    <Matrix report={latest.data} />
                )}
            </Card>

            {!o.trafficMetrics.available ? (
                <Card className='p-5'>
                    <p className='text-sm font-medium text-ink'>Traffic metrics unavailable</p>
                    <p className='mt-1 type-small text-ink-muted'>
                        {o.trafficMetrics.note ??
                            'This app does not record referral visits or AI-crawler requests, so there is no traffic metric.'}
                    </p>
                </Card>
            ) : (
                <Card className='p-5'>
                    <div className='flex flex-wrap items-baseline justify-between gap-2'>
                        <p className='text-sm font-medium text-ink'>
                            Website traffic from AI (last {o.trafficMetrics.periodDays ?? 30} days)
                        </p>
                        <a href='/dashboard/analytics' className='type-small text-link hover:underline'>
                            Open analytics
                        </a>
                    </div>
                    <p className='mt-1 type-small text-ink-muted'>{o.trafficMetrics.note}</p>
                    <div className='mt-3 grid gap-4 sm:grid-cols-2'>
                        <div>
                            <p className='font-poppins text-2xl font-semibold text-navy'>
                                {o.trafficMetrics.aiReferrals?.visits ?? 0}
                            </p>
                            <p className='type-small text-ink-muted'>Visits referred by AI assistants</p>
                            <p className='mt-1 text-xs text-ink-muted'>
                                {o.trafficMetrics.aiReferrals?.byAssistant
                                    .map((a) => `${a.name} ${a.visits}`)
                                    .join(' · ') || 'None yet'}
                            </p>
                        </div>
                        <div>
                            <p className='font-poppins text-2xl font-semibold text-navy'>
                                {o.trafficMetrics.aiCrawlers?.hits ?? 0}
                            </p>
                            <p className='type-small text-ink-muted'>Requests by AI crawlers</p>
                            <p className='mt-1 text-xs text-ink-muted'>
                                {o.trafficMetrics.aiCrawlers?.byBot.map((b) => `${b.bot} ${b.hits}`).join(' · ') ||
                                    (o.trafficMetrics.aiCrawlers?.ingestConfigured
                                        ? 'None yet'
                                        : 'Crawler logging not configured')}
                            </p>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
}

function TrendBars({ report }: Readonly<{ report: TrendsReport }>) {
    const points = report.points;
    if (points.every((p) => p.overall.checks === 0)) {
        return <p className='type-small text-ink-muted'>No checks in this period yet.</p>;
    }
    return (
        <div>
            <div className='flex h-44 items-end gap-1.5 sm:gap-2' role='img' aria-label='Weekly mention rate bar chart'>
                {points.map((p) => {
                    const rate = p.overall.mentionRate;
                    const height = rate === null ? 0 : Math.max(2, rate * 100);
                    return (
                        <div key={p.weekStart} className='group flex h-full min-w-0 flex-1 flex-col justify-end'>
                            <span className='mb-1 hidden text-center text-[10px] text-ink-muted sm:block'>
                                {rate === null ? '' : pct(rate)}
                            </span>
                            <div
                                className={cn(
                                    'w-full rounded-t-md',
                                    rate === null ? 'h-1 bg-surface-soft' : 'bg-navy group-hover:bg-coral'
                                )}
                                style={rate === null ? undefined : { height: `${height}%` }}
                                title={`Week of ${p.weekStart}: ${pct(rate)} (${p.overall.mentions}/${p.overall.checks} checks)`}
                            />
                        </div>
                    );
                })}
            </div>
            <div className='mt-2 flex gap-1.5 border-t border-dash-line pt-1.5 sm:gap-2'>
                {points.map((p, i) => (
                    <span key={p.weekStart} className='min-w-0 flex-1 truncate text-center text-[10px] text-ink-muted'>
                        {i % 2 === 0 ? formatShort(p.weekStart) : ''}
                    </span>
                ))}
            </div>
        </div>
    );
}

const formatShort = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

function Matrix({ report }: Readonly<{ report: LatestReport }>) {
    const providers = useMemo(() => {
        const set = new Set<ProviderId>(report.byProvider.map((p) => p.provider));
        for (const row of report.rows) for (const id of Object.keys(row.providers)) set.add(id as ProviderId);
        return [...set];
    }, [report]);
    const rows = report.rows.filter((r) => r.isActive || Object.keys(r.providers).length > 0);

    if (rows.length === 0) return <p className='px-5 py-6 type-small text-ink-muted'>No questions yet.</p>;
    if (providers.length === 0) {
        return (
            <p className='px-5 py-6 type-small text-ink-muted'>No results yet. Start a run or add a manual result.</p>
        );
    }
    return (
        <div className='overflow-x-auto'>
            <table className='w-full text-sm' style={{ minWidth: 320 + providers.length * 110 }}>
                <thead className='bg-surface-soft text-left text-xs font-medium text-ink-muted'>
                    <tr>
                        <th className='sticky left-0 bg-surface-soft px-5 py-2.5'>Question</th>
                        {providers.map((p) => (
                            <th key={p} className='px-3 py-2.5 text-center'>
                                {providerLabel(p)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className='divide-y divide-dash-line'>
                    {rows.map((row) => (
                        <tr key={row.questionId} className={cn(!row.isActive && 'opacity-60')}>
                            <td className='sticky left-0 max-w-[320px] bg-surface px-5 py-2.5'>
                                <p className='line-clamp-2 text-ink'>{row.question}</p>
                                <p className='text-xs text-ink-muted'>{row.keyword}</p>
                            </td>
                            {providers.map((p) => {
                                const cell = row.providers[p];
                                return (
                                    <td key={p} className='px-3 py-2.5 text-center'>
                                        {!cell ? (
                                            <span className='text-ink-muted'>-</span>
                                        ) : (
                                            <span
                                                className='inline-flex flex-col items-center'
                                                title={`${formatDate(cell.checkedAt, true)} (${cell.source}), ${cell.citations} citation(s)`}>
                                                {cell.mentioned ? (
                                                    <CircleCheck
                                                        className='size-5 text-success'
                                                        aria-label='Mentioned'
                                                    />
                                                ) : (
                                                    <CircleX
                                                        className='size-5 text-crimson'
                                                        aria-label='Not mentioned'
                                                    />
                                                )}
                                                <span className='text-xs text-ink-muted'>
                                                    {cell.position !== null
                                                        ? `#${cell.position}`
                                                        : cell.mentioned
                                                          ? 'n/a'
                                                          : ''}
                                                </span>
                                            </span>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/* =============================================================== questions */

interface QuestionDraft {
    id?: string;
    question: string;
    keyword: string;
    topic: string;
    order: string;
    isActive: boolean;
}

const blankQuestion = (): QuestionDraft => ({
    question: '',
    keyword: '',
    topic: 'general',
    order: '0',
    isActive: true
});

type QuestionSort = 'order' | 'question' | 'topic' | 'updated';

function QuestionsTab() {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [sort, setSort] = useState<QuestionSort>('order');
    const [draft, setDraft] = useState<QuestionDraft | null>(null);
    const [historyFor, setHistoryFor] = useState<VisibilityQuestion | null>(null);
    const [seeding, setSeeding] = useState(false);
    const [toggling, setToggling] = useState<string | null>(null);
    const { data, loading, error, refetch, setData } = useQuery<VisibilityQuestion[]>(visibilityPaths.questions, {
        limit: 200,
        isActive: status === '' ? undefined : status === 'active'
    });

    const rows = useMemo(() => {
        const term = search.trim().toLowerCase();
        const list = (data ?? []).filter(
            (q) =>
                !term ||
                q.question.toLowerCase().includes(term) ||
                q.keyword.toLowerCase().includes(term) ||
                q.topic.toLowerCase().includes(term)
        );
        const sorted = [...list];
        sorted.sort((a, b) => {
            if (sort === 'question') return a.question.localeCompare(b.question);
            if (sort === 'topic') return a.topic.localeCompare(b.topic) || a.order - b.order;
            if (sort === 'updated') return b.updatedAt.localeCompare(a.updatedAt);
            return a.order - b.order || a.createdAt.localeCompare(b.createdAt);
        });
        return sorted;
    }, [data, search, sort]);

    const seed = async () => {
        setSeeding(true);
        try {
            const result = await visibilityApi.seedStarter();
            toast.success(result.data.skipped ? result.message : `${result.data.inserted} starter questions added`);
            refetch();
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setSeeding(false);
        }
    };

    const toggle = async (q: VisibilityQuestion) => {
        setToggling(q.id);
        try {
            const result = await visibilityApi.setQuestionActive(q.id, !q.isActive);
            setData((list) => list?.map((x) => (x.id === q.id ? result.data : x)) ?? null);
            toast.success(result.data.isActive ? 'Question activated' : 'Question paused');
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setToggling(null);
        }
    };

    return (
        <div>
            <Toolbar>
                <SearchInput value={search} onChange={setSearch} placeholder='Search questions...' />
                <FilterSelect
                    label='Status'
                    value={status}
                    onChange={setStatus}
                    options={[
                        { value: '', label: 'All questions' },
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' }
                    ]}
                />
                <FilterSelect
                    label='Sort'
                    value={sort}
                    onChange={(v) => setSort(v as QuestionSort)}
                    options={[
                        { value: 'order', label: 'Sort: order' },
                        { value: 'question', label: 'Sort: A-Z' },
                        { value: 'topic', label: 'Sort: topic' },
                        { value: 'updated', label: 'Sort: recently updated' }
                    ]}
                />
                <Button size='dash' className='sm:ml-auto' onClick={() => setDraft(blankQuestion())}>
                    <Plus className='size-4' aria-hidden='true' />
                    Add question
                </Button>
            </Toolbar>

            {error ? (
                <ErrorState message={errorMessage(error)} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton />
            ) : (data ?? []).length === 0 && !status ? (
                <EmptyState
                    title='No questions yet'
                    description='Track the questions customers ask AI assistants. Start with a ready-made set and edit it.'
                    icon={Sparkles}
                    action={
                        <div className='flex flex-wrap justify-center gap-2'>
                            <Button size='dash' onClick={seed} disabled={seeding}>
                                {seeding ? <Spinner className='size-4 text-white' /> : <Sparkles className='size-4' />}
                                Add starter questions
                            </Button>
                            <Button size='dash' variant='outline' onClick={() => setDraft(blankQuestion())}>
                                Add my own
                            </Button>
                        </div>
                    }
                />
            ) : rows.length === 0 ? (
                <EmptyState title='No matching questions' description='Try another search or filter.' />
            ) : (
                <Card className='divide-y divide-dash-line'>
                    {rows.map((q) => (
                        <div key={q.id} className='flex flex-wrap items-center gap-3 px-5 py-3.5'>
                            <div className='min-w-0 flex-1 basis-64'>
                                <p className={cn('text-sm font-medium text-ink', !q.isActive && 'text-ink-muted')}>
                                    {q.question}
                                </p>
                                <div className='mt-1 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted'>
                                    <Badge tone='navy'>{q.keyword}</Badge>
                                    <Badge>{q.topic}</Badge>
                                    <span>Order {q.order}</span>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <button
                                    type='button'
                                    role='switch'
                                    aria-checked={q.isActive}
                                    aria-label={q.isActive ? 'Deactivate question' : 'Activate question'}
                                    disabled={toggling === q.id}
                                    onClick={() => toggle(q)}
                                    className={cn(
                                        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50',
                                        q.isActive ? 'bg-navy' : 'bg-track'
                                    )}>
                                    <span
                                        className={cn(
                                            'inline-block size-5 rounded-full bg-white shadow transition-transform',
                                            q.isActive ? 'translate-x-[22px]' : 'translate-x-0.5'
                                        )}
                                    />
                                </button>
                                <Button
                                    size='dashIcon'
                                    variant='ghost'
                                    aria-label='History'
                                    title='History'
                                    onClick={() => setHistoryFor(q)}>
                                    <History className='size-4' />
                                </Button>
                                <Button
                                    size='dashIcon'
                                    variant='ghost'
                                    aria-label='Edit'
                                    title='Edit'
                                    onClick={() =>
                                        setDraft({
                                            id: q.id,
                                            question: q.question,
                                            keyword: q.keyword,
                                            topic: q.topic,
                                            order: String(q.order),
                                            isActive: q.isActive
                                        })
                                    }>
                                    <Pencil className='size-4' />
                                </Button>
                            </div>
                        </div>
                    ))}
                </Card>
            )}

            {draft ? (
                <QuestionModal
                    draft={draft}
                    onClose={() => setDraft(null)}
                    onSaved={() => {
                        setDraft(null);
                        refetch();
                    }}
                />
            ) : null}
            <HistoryDrawer question={historyFor} onClose={() => setHistoryFor(null)} />
        </div>
    );
}

function QuestionModal({
    draft: initial,
    onClose,
    onSaved
}: Readonly<{ draft: QuestionDraft; onClose: () => void; onSaved: () => void }>) {
    const [draft, setDraft] = useState(initial);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const set = <K extends keyof QuestionDraft>(key: K, value: QuestionDraft[K]) =>
        setDraft((d) => ({ ...d, [key]: value }));

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        setSaving(true);
        setErrors({});
        const body = {
            question: draft.question.trim(),
            keyword: draft.keyword.trim(),
            topic: draft.topic.trim() || 'general',
            order: Number.parseInt(draft.order, 10) || 0,
            isActive: draft.isActive
        };
        try {
            if (draft.id) await visibilityApi.updateQuestion(draft.id, body);
            else await visibilityApi.createQuestion(body);
            toast.success(draft.id ? 'Question saved' : 'Question added');
            onSaved();
        } catch (err) {
            if (err instanceof ApiError) setErrors(err.fieldErrors);
            toast.error(errorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal
            open
            onClose={onClose}
            title={draft.id ? 'Edit question' : 'Add question'}
            description='Write it the way a customer would ask an AI assistant.'
            footer={
                <>
                    <Button size='dash' variant='outline' onClick={onClose}>
                        Cancel
                    </Button>
                    <Button size='dash' type='submit' form='visibility-question' disabled={saving}>
                        {saving ? <Spinner className='size-4 text-white' /> : null}
                        Save
                    </Button>
                </>
            }>
            <form id='visibility-question' onSubmit={submit} className='space-y-4'>
                <TextAreaField
                    label='Question'
                    required
                    rows={3}
                    minLength={10}
                    maxLength={300}
                    value={draft.question}
                    onChange={(e) => set('question', e.target.value)}
                    error={errors.question}
                    placeholder='What is the best place to learn Spanish in London?'
                />
                <TextField
                    label='Keyword'
                    required
                    minLength={2}
                    maxLength={120}
                    value={draft.keyword}
                    onChange={(e) => set('keyword', e.target.value)}
                    error={errors.keyword}
                    hint='Used for organic search rank and Search Console queries.'
                />
                <div className='grid gap-4 sm:grid-cols-2'>
                    <TextField
                        label='Topic'
                        maxLength={80}
                        value={draft.topic}
                        onChange={(e) => set('topic', e.target.value)}
                        error={errors.topic}
                    />
                    <TextField
                        label='Order'
                        type='number'
                        min={0}
                        max={10000}
                        value={draft.order}
                        onChange={(e) => set('order', e.target.value)}
                        error={errors.order}
                    />
                </div>
                <SwitchField
                    label='Active'
                    description='Inactive questions are skipped by runs and hidden from the overview.'
                    checked={draft.isActive}
                    onChange={(v) => set('isActive', v)}
                />
            </form>
        </Modal>
    );
}

function HistoryDrawer({ question, onClose }: Readonly<{ question: VisibilityQuestion | null; onClose: () => void }>) {
    const [provider, setProvider] = useState('');
    const { data, loading, error, refetch } = useQuery<QuestionHistory>(
        question ? visibilityPaths.history(question.id) : null,
        { limit: 100, provider: provider || undefined }
    );
    return (
        <Drawer
            open={question !== null}
            onClose={onClose}
            title='Question history'
            description={question?.question}
            wide>
            <div className='mb-4'>
                <FilterSelect
                    label='Provider'
                    value={provider}
                    onChange={setProvider}
                    options={[
                        { value: '', label: 'All providers' },
                        ...(Object.keys(PROVIDER_LABEL) as ProviderId[]).map((id) => ({
                            value: id,
                            label: PROVIDER_LABEL[id]
                        }))
                    ]}
                />
            </div>
            {error ? (
                <ErrorState message={errorMessage(error)} onRetry={refetch} />
            ) : loading || !data ? (
                <ListSkeleton rows={4} />
            ) : data.results.length === 0 ? (
                <EmptyState title='No results yet' description='Results appear here after a run or a manual entry.' />
            ) : (
                <ul className='space-y-3'>
                    {data.results.map((r) => (
                        <li key={r.id} className='rounded-xl border border-dash-line p-4'>
                            <div className='flex flex-wrap items-center gap-2'>
                                <span className='text-sm font-medium text-ink'>{providerLabel(r.provider)}</span>
                                {r.error ? (
                                    <Badge tone='danger'>Error</Badge>
                                ) : r.mentioned ? (
                                    <Badge tone='success'>
                                        Mentioned{r.position !== null ? ` #${r.position}` : ''}
                                    </Badge>
                                ) : (
                                    <Badge tone='neutral'>Not mentioned</Badge>
                                )}
                                <Badge tone={r.source === 'manual' ? 'coral' : 'navy'}>{r.source}</Badge>
                                <span className='ml-auto text-xs text-ink-muted'>{formatDate(r.checkedAt, true)}</span>
                            </div>
                            {r.error ? <p className='mt-2 text-xs text-crimson'>{r.error.message}</p> : null}
                            {r.snippet ? <p className='mt-2 line-clamp-4 type-small text-ink'>{r.snippet}</p> : null}
                            {r.metrics ? (
                                <p className='mt-2 text-xs text-ink-muted'>
                                    {['clicks', 'impressions', 'ctr', 'avgPosition']
                                        .filter((k) => r.metrics?.[k] !== undefined)
                                        .map((k) => `${k}: ${String(r.metrics?.[k])}`)
                                        .join(' · ')}
                                </p>
                            ) : null}
                            {r.competitors.length > 0 ? (
                                <p className='mt-2 text-xs text-ink-muted'>
                                    Competitors: {r.competitors.map((c) => c.name).join(', ')}
                                </p>
                            ) : null}
                            {r.citations.length > 0 ? (
                                <details className='mt-2 text-xs'>
                                    <summary className='cursor-pointer text-navy'>
                                        {r.citations.length} citation(s)
                                    </summary>
                                    <ul className='mt-1 space-y-0.5 break-all text-ink-muted'>
                                        {r.citations.map((c) => (
                                            <li key={c}>{c}</li>
                                        ))}
                                    </ul>
                                </details>
                            ) : null}
                        </li>
                    ))}
                </ul>
            )}
        </Drawer>
    );
}

/* ==================================================================== runs */

function RunsTab() {
    const confirm = useConfirm();
    const current = useQuery<VisibilityRun | null>(visibilityPaths.currentRun);
    const runs = useQuery<VisibilityRun[]>(visibilityPaths.runs, { limit: 15 });
    const providers = useQuery<ProviderStatuses>(visibilityPaths.providers);
    const [busy, setBusy] = useState<string | null>(null);
    const [selected, setSelected] = useState<AutoProviderId[] | null>(null);

    const run = current.data;
    const active = run ? ACTIVE_RUN_STATUSES.includes(run.status) : false;
    const refetchCurrent = current.refetch;
    const refetchRuns = runs.refetch;

    useEffect(() => {
        if (!active) return;
        const id = setInterval(() => {
            refetchCurrent();
            refetchRuns();
        }, 4000);
        return () => clearInterval(id);
    }, [active, refetchCurrent, refetchRuns]);

    const configured = (providers.data?.automatic ?? []).filter((p) => p.configured).map((p) => p.id);
    const chosen = selected ?? configured;

    const act = async (key: string, fn: () => Promise<{ message: string }>) => {
        setBusy(key);
        try {
            const result = await fn();
            toast.success(result.message);
        } catch (err) {
            if (err instanceof ApiError && err.status === 409) toast.error('A run is already in progress.');
            else toast.error(errorMessage(err));
        } finally {
            setBusy(null);
            refetchCurrent();
            refetchRuns();
        }
    };

    const start = () =>
        act('start', () =>
            visibilityApi.startRun(
                selected && selected.length > 0 && selected.length < configured.length ? { providers: selected } : {}
            )
        );

    const cancel = async (id: string) => {
        if (
            await confirm({
                title: 'Cancel this run?',
                description: 'Pending checks are discarded. Results already recorded are kept.',
                confirmLabel: 'Cancel run',
                danger: true
            })
        )
            void act('cancel', () => visibilityApi.cancelRun(id));
    };

    return (
        <div className='space-y-6'>
            <Card>
                <CardHeader
                    title='Current run'
                    actions={
                        run && run.status !== 'completed' && run.status !== 'cancelled' && run.status !== 'failed' ? (
                            <div className='flex flex-wrap gap-2'>
                                {run.status === 'running' || run.status === 'queued' ? (
                                    <Button
                                        size='dash'
                                        variant='outline'
                                        disabled={busy !== null || run.pauseRequested}
                                        onClick={() => act('pause', () => visibilityApi.pauseRun(run.id))}>
                                        <Pause className='size-4' />
                                        {run.pauseRequested ? 'Pausing...' : 'Pause'}
                                    </Button>
                                ) : null}
                                {run.status === 'paused' || run.status === 'interrupted' ? (
                                    <Button
                                        size='dash'
                                        variant='navy'
                                        disabled={busy !== null}
                                        onClick={() => act('resume', () => visibilityApi.resumeRun(run.id))}>
                                        <Play className='size-4' />
                                        Resume
                                    </Button>
                                ) : null}
                                <Button
                                    size='dash'
                                    variant='dangerSoft'
                                    disabled={busy !== null || run.cancelRequested}
                                    onClick={() => cancel(run.id)}>
                                    <Square className='size-4' />
                                    Cancel
                                </Button>
                            </div>
                        ) : null
                    }
                />
                <div className='p-5'>
                    {current.error ? (
                        <ErrorState message={errorMessage(current.error)} onRetry={current.refetch} />
                    ) : current.loading && current.data === null ? (
                        <Skeleton className='h-24' />
                    ) : !run ? (
                        <p className='type-small text-ink-muted'>No runs yet. Start the first one below.</p>
                    ) : (
                        <RunDetail run={run} />
                    )}
                </div>
            </Card>

            <Card>
                <CardHeader
                    title='Start a run'
                    description='Checks every active question against each configured automatic provider. Consumer assistants are manual entry only.'
                    actions={
                        <Button size='dash' onClick={start} disabled={busy !== null || active || chosen.length === 0}>
                            {busy === 'start' ? <Spinner className='size-4 text-white' /> : <Play className='size-4' />}
                            Start run
                        </Button>
                    }
                />
                <div className='p-5'>
                    {providers.error ? (
                        <ErrorState message={errorMessage(providers.error)} onRetry={providers.refetch} />
                    ) : !providers.data ? (
                        <Skeleton className='h-16' />
                    ) : configured.length === 0 ? (
                        <p className='type-small text-ink-muted'>
                            No automatic provider is configured. See Providers & schedule for the required environment
                            variables.
                        </p>
                    ) : (
                        <div className='grid gap-1 sm:grid-cols-2'>
                            {providers.data.automatic.map((p) => (
                                <div key={p.id} className={cn(!p.configured && 'pointer-events-none opacity-50')}>
                                    <CheckField
                                        label={providerLabel(p.id)}
                                        description={p.configured ? undefined : 'Not configured'}
                                        checked={p.configured && chosen.includes(p.id)}
                                        onChange={(on) =>
                                            setSelected(on ? [...chosen, p.id] : chosen.filter((x) => x !== p.id))
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                    {active ? (
                        <p className='mt-3 text-xs text-ink-muted'>
                            A run is in progress; wait for it to finish first.
                        </p>
                    ) : null}
                </div>
            </Card>

            <Card>
                <CardHeader title='Recent runs' />
                {runs.error ? (
                    <div className='p-5'>
                        <ErrorState message={errorMessage(runs.error)} onRetry={runs.refetch} />
                    </div>
                ) : !runs.data ? (
                    <div className='p-5'>
                        <ListSkeleton rows={3} />
                    </div>
                ) : runs.data.length === 0 ? (
                    <p className='px-5 py-6 type-small text-ink-muted'>No runs yet.</p>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full min-w-[640px] text-sm'>
                            <thead className='bg-surface-soft text-left text-xs font-medium text-ink-muted'>
                                <tr>
                                    <th className='px-5 py-2.5'>Started</th>
                                    <th className='px-3 py-2.5'>Status</th>
                                    <th className='px-3 py-2.5'>Trigger</th>
                                    <th className='px-3 py-2.5'>Providers</th>
                                    <th className='px-3 py-2.5'>Progress</th>
                                    <th className='px-3 py-2.5'>Errors</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-dash-line'>
                                {runs.data.map((r) => (
                                    <tr key={r.id}>
                                        <td className='px-5 py-2.5'>{formatDate(r.startedAt ?? r.createdAt, true)}</td>
                                        <td className='px-3 py-2.5'>
                                            <RunStatusBadge status={r.status} />
                                        </td>
                                        <td className='px-3 py-2.5 capitalize'>{r.trigger}</td>
                                        <td className='px-3 py-2.5 text-xs'>
                                            {r.providers.map((p) => providerLabel(p)).join(', ') || '-'}
                                        </td>
                                        <td className='px-3 py-2.5'>
                                            {r.completed}/{r.total}
                                            {r.failed ? (
                                                <span className='text-crimson'> · {r.failed} failed</span>
                                            ) : null}
                                            {r.skipped ? (
                                                <span className='text-ink-muted'> · {r.skipped} skipped</span>
                                            ) : null}
                                        </td>
                                        <td className='px-3 py-2.5'>{r.errors.length || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
}

function RunDetail({ run }: Readonly<{ run: VisibilityRun }>) {
    const done = run.completed + run.failed + run.skipped;
    const progress = run.total > 0 ? Math.min(100, (done / run.total) * 100) : 0;
    return (
        <div className='space-y-4'>
            <div className='flex flex-wrap items-center gap-2 text-sm'>
                <RunStatusBadge status={run.status} />
                <span className='text-ink-muted'>
                    {run.trigger === 'schedule' ? 'Scheduled' : 'Manual'} run · started{' '}
                    {formatDate(run.startedAt ?? run.createdAt, true)}
                    {run.finishedAt ? ` · finished ${formatDate(run.finishedAt, true)}` : ''}
                </span>
                {ACTIVE_RUN_STATUSES.includes(run.status) ? <Spinner className='size-4' /> : null}
            </div>
            <div>
                <div className='h-2.5 overflow-hidden rounded-full bg-surface-soft'>
                    <div className='h-full rounded-full bg-coral transition-all' style={{ width: `${progress}%` }} />
                </div>
                <div className='mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted'>
                    <span>
                        <strong className='text-ink'>{run.completed}</strong> completed
                    </span>
                    <span>
                        <strong className='text-crimson'>{run.failed}</strong> failed
                    </span>
                    <span>
                        <strong className='text-ink'>{run.skipped}</strong> skipped
                    </span>
                    <span>
                        <strong className='text-ink'>{run.pendingCount}</strong> pending
                    </span>
                    <span>
                        <strong className='text-ink'>{run.total}</strong> total
                    </span>
                </div>
            </div>
            {run.currentTask ? (
                <p className='text-sm text-ink'>
                    <span className='text-ink-muted'>Checking {providerLabel(run.currentTask.provider)}: </span>
                    {run.currentTask.question}
                </p>
            ) : null}
            {run.status === 'paused' ? (
                <p className='rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning'>
                    {run.pauseReason === 'quota'
                        ? `Paused because a provider quota is used up${run.resumeAfter ? `; can resume after ${formatDate(run.resumeAfter, true)}` : ''}.`
                        : 'Paused by a user. Resume to continue the pending checks.'}
                </p>
            ) : null}
            {run.status === 'interrupted' ? (
                <p className='rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning'>
                    The run stopped unexpectedly (server restart). Resume to continue the pending checks.
                </p>
            ) : null}
            {run.skippedProviders.length > 0 ? (
                <p className='text-xs text-ink-muted'>
                    Skipped: {run.skippedProviders.map((s) => `${providerLabel(s.provider)} (${s.reason})`).join(', ')}
                </p>
            ) : null}
            {run.errors.length > 0 ? (
                <details open={run.errors.length <= 3}>
                    <summary className='cursor-pointer text-sm font-medium text-crimson'>
                        {run.errors.length} error(s)
                    </summary>
                    <ul className='mt-2 space-y-1.5'>
                        {run.errors.map((e, i) => (
                            <li key={`${e.at}-${i}`} className='rounded-lg bg-crimson-soft px-3 py-2 text-xs text-ink'>
                                <span className='font-medium'>{providerLabel(e.provider)}</span> · {e.code}: {e.message}
                                <span className='ml-1 text-ink-muted'>({formatDate(e.at, true)})</span>
                            </li>
                        ))}
                    </ul>
                </details>
            ) : null}
        </div>
    );
}

/* ====================================================== providers/schedule */

function ProvidersTab() {
    const providers = useQuery<ProviderStatuses>(visibilityPaths.providers);
    return (
        <div className='grid gap-6 xl:grid-cols-2'>
            <Card>
                <CardHeader
                    title='Providers'
                    description='Keys come from the Connections tab or, as a fallback, server environment variables; values are never shown.'
                />
                <div className='p-5'>
                    {providers.error ? (
                        <ErrorState message={errorMessage(providers.error)} onRetry={providers.refetch} />
                    ) : !providers.data ? (
                        <ListSkeleton rows={4} />
                    ) : (
                        <div className='space-y-3'>
                            {providers.data.automatic.map((p) => (
                                <div key={p.id} className='rounded-xl border border-dash-line p-4'>
                                    <div className='flex flex-wrap items-center gap-2'>
                                        <span className='text-sm font-medium text-ink'>
                                            {p.label ?? providerLabel(p.id)}
                                        </span>
                                        <Badge tone={p.configured ? 'success' : 'neutral'}>
                                            {p.configured ? 'Configured' : 'Not configured'}
                                        </Badge>
                                        {p.quota?.exhausted ? <Badge tone='warning'>Quota used up</Badge> : null}
                                    </div>
                                    {p.requiredEnv && p.requiredEnv.length > 0 ? (
                                        <p className='mt-2 text-xs text-ink-muted'>
                                            Env:{' '}
                                            {p.requiredEnv.map((name) => (
                                                <code
                                                    key={name}
                                                    className='mr-1 rounded bg-surface-soft px-1.5 py-0.5 text-ink'>
                                                    {name}
                                                </code>
                                            ))}
                                        </p>
                                    ) : null}
                                    {p.quota ? (
                                        <p className='mt-2 text-xs text-ink-muted'>
                                            {(['daily', 'monthly'] as const)
                                                .filter((k) => p.quota?.[k].limit !== null)
                                                .map((k) => `${k}: ${p.quota?.[k].used}/${p.quota?.[k].limit}`)
                                                .join(' · ') || 'No quota limit'}
                                        </p>
                                    ) : null}
                                </div>
                            ))}
                            <div className='rounded-xl border border-dashed border-dash-line p-4'>
                                <p className='text-sm font-medium text-ink'>Manual entry only</p>
                                <p className='mt-1 text-xs text-ink-muted'>
                                    {providers.data.manual.map((id) => providerLabel(id)).join(', ')}. These are never
                                    scraped or automated; record observed answers in the Manual entry tab.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </Card>
            <ScheduleCard />
        </div>
    );
}

function ScheduleCard() {
    const { data, error, refetch, setData } = useQuery<VisibilitySchedule>(visibilityPaths.schedule);
    const [draft, setDraft] = useState<VisibilitySchedule | null>(null);
    const [saving, setSaving] = useState(false);
    const value = draft ?? data;

    const save = async () => {
        if (!value) return;
        setSaving(true);
        try {
            const result = await visibilityApi.updateSchedule({
                enabled: value.enabled,
                dayOfWeek: value.dayOfWeek,
                hour: value.hour,
                timezone: value.timezone.trim()
            });
            setData(() => result.data);
            setDraft(null);
            toast.success(result.message);
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const set = <K extends keyof VisibilitySchedule>(key: K, v: VisibilitySchedule[K]) =>
        setDraft((d) => ({ ...(d ?? (data as VisibilitySchedule)), [key]: v }));

    return (
        <Card>
            <CardHeader
                title='Weekly schedule'
                description={
                    data?.enabled && data.nextRunAt
                        ? `Next run ${formatDate(data.nextRunAt, true)}`
                        : 'Automatic weekly run'
                }
                actions={<CalendarClock className='size-5 text-navy' aria-hidden='true' />}
            />
            <div className='space-y-4 p-5'>
                {error ? (
                    <ErrorState message={errorMessage(error)} onRetry={refetch} />
                ) : !value ? (
                    <Skeleton className='h-40' />
                ) : (
                    <>
                        <SwitchField
                            label='Run every week'
                            description='Starts a run of all active questions against configured providers.'
                            checked={value.enabled}
                            onChange={(v) => set('enabled', v)}
                        />
                        <div className='grid gap-4 sm:grid-cols-3'>
                            <SelectField
                                label='Day'
                                value={String(value.dayOfWeek)}
                                onChange={(e) => set('dayOfWeek', Number(e.target.value))}
                                options={DAYS.map((d, i) => ({ value: String(i), label: d }))}
                            />
                            <SelectField
                                label='Hour'
                                value={String(value.hour)}
                                onChange={(e) => set('hour', Number(e.target.value))}
                                options={Array.from({ length: 24 }, (_, h) => ({
                                    value: String(h),
                                    label: `${String(h).padStart(2, '0')}:00`
                                }))}
                            />
                            <TextField
                                label='Timezone'
                                value={value.timezone}
                                onChange={(e) => set('timezone', e.target.value)}
                                placeholder='Europe/London'
                                maxLength={60}
                            />
                        </div>
                        <div className='flex justify-end gap-2'>
                            {draft ? (
                                <Button size='dash' variant='outline' onClick={() => setDraft(null)} disabled={saving}>
                                    Reset
                                </Button>
                            ) : null}
                            <Button size='dash' onClick={save} disabled={saving || !draft}>
                                {saving ? <Spinner className='size-4 text-white' /> : null}
                                Save schedule
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </Card>
    );
}

/* ================================================================== manual */

interface ManualDraft {
    questionId: string;
    provider: ManualProviderId;
    mentioned: '' | 'yes' | 'no';
    position: string;
    citations: string;
    competitors: string[];
    snippet: string;
    answerText: string;
    checkedAt: string;
}

const today = () => new Date().toISOString().slice(0, 10);

const blankManual = (questionId = ''): ManualDraft => ({
    questionId,
    provider: 'chatgpt',
    mentioned: '',
    position: '',
    citations: '',
    competitors: [],
    snippet: '',
    answerText: '',
    checkedAt: today()
});

function ManualTab() {
    const questions = useQuery<VisibilityQuestion[]>(visibilityPaths.questions, { limit: 200 });
    const [draft, setDraft] = useState<ManualDraft>(blankManual());
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const set = <K extends keyof ManualDraft>(key: K, value: ManualDraft[K]) =>
        setDraft((d) => ({ ...d, [key]: value }));

    const options = useMemo(
        () =>
            [...(questions.data ?? [])]
                .sort((a, b) => Number(b.isActive) - Number(a.isActive) || a.order - b.order)
                .map((q) => ({ value: q.id, label: `${q.isActive ? '' : '(inactive) '}${q.question}` })),
        [questions.data]
    );

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        if (!draft.questionId) {
            setErrors({ questionId: 'Choose a question' });
            return;
        }
        const position = draft.position.trim() ? Number.parseInt(draft.position, 10) : null;
        if (position !== null && draft.mentioned === 'no') {
            setErrors({ position: 'A position can only be recorded when the business was mentioned' });
            return;
        }
        setSaving(true);
        setErrors({});
        try {
            await visibilityApi.addManualResult({
                questionId: draft.questionId,
                provider: draft.provider,
                checkedAt: draft.checkedAt || undefined,
                ...(draft.mentioned ? { mentioned: draft.mentioned === 'yes' } : {}),
                ...(position !== null ? { position } : {}),
                ...(draft.answerText.trim() ? { answerText: draft.answerText } : {}),
                ...(draft.snippet.trim() ? { snippet: draft.snippet.trim() } : {}),
                citations: draft.citations
                    .split(/\s*[\n,]\s*/)
                    .map((c) => c.trim())
                    .filter(Boolean),
                competitors: draft.competitors
            });
            toast.success('Result recorded');
            setDraft(blankManual(draft.questionId));
        } catch (err) {
            if (err instanceof ApiError) setErrors(err.fieldErrors);
            toast.error(errorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    if (questions.error) return <ErrorState message={errorMessage(questions.error)} onRetry={questions.refetch} />;
    if (!questions.data) return <ListSkeleton rows={4} />;
    if (questions.data.length === 0) {
        return (
            <EmptyState
                title='No questions yet'
                description='Add questions on the Questions tab first; manual results are recorded against a question.'
                icon={Trophy}
            />
        );
    }

    return (
        <Card className='max-w-3xl'>
            <CardHeader
                title='Record an observed answer'
                description='Ask the assistant the question yourself, then record what it said. Mention, position and competitors are derived from the pasted answer when left blank.'
            />
            <form onSubmit={submit} className='space-y-4 p-5'>
                <SelectField
                    label='Question'
                    required
                    value={draft.questionId}
                    onChange={(e) => set('questionId', e.target.value)}
                    error={errors.questionId}
                    options={[{ value: '', label: 'Choose a question...' }, ...options]}
                />
                <div className='grid gap-4 sm:grid-cols-3'>
                    <SelectField
                        label='Provider'
                        required
                        value={draft.provider}
                        onChange={(e) => set('provider', e.target.value as ManualProviderId)}
                        error={errors.provider}
                        options={MANUAL_PROVIDERS.map((id) => ({ value: id, label: PROVIDER_LABEL[id] }))}
                    />
                    <SelectField
                        label='Mentioned?'
                        value={draft.mentioned}
                        onChange={(e) => set('mentioned', e.target.value as ManualDraft['mentioned'])}
                        error={errors.mentioned}
                        options={[
                            { value: '', label: 'Detect from answer' },
                            { value: 'yes', label: 'Yes' },
                            { value: 'no', label: 'No' }
                        ]}
                    />
                    <TextField
                        label='Position'
                        type='number'
                        min={1}
                        max={100}
                        value={draft.position}
                        onChange={(e) => set('position', e.target.value)}
                        error={errors.position}
                        hint='Leave blank if unclear'
                        disabled={draft.mentioned === 'no'}
                    />
                </div>
                <TextField
                    label='Date observed'
                    type='date'
                    max={today()}
                    min='2020-01-01'
                    value={draft.checkedAt}
                    onChange={(e) => set('checkedAt', e.target.value)}
                    error={errors.checkedAt}
                    wrapperClassName='sm:max-w-xs'
                />
                <TextAreaField
                    label='Full answer (optional)'
                    rows={5}
                    maxLength={5000}
                    value={draft.answerText}
                    onChange={(e) => set('answerText', e.target.value)}
                    error={errors.answerText}
                    hint='Paste the answer to let the server detect mentions, list position and competitors.'
                />
                <TextAreaField
                    label='Snippet'
                    rows={2}
                    maxLength={1000}
                    value={draft.snippet}
                    onChange={(e) => set('snippet', e.target.value)}
                    error={errors.snippet}
                    hint='Short excerpt to show in history. Defaults to the start of the answer.'
                />
                <TextAreaField
                    label='Citations'
                    rows={3}
                    value={draft.citations}
                    onChange={(e) => set('citations', e.target.value)}
                    error={Object.entries(errors).find(([k]) => k.startsWith('citations'))?.[1]}
                    hint='One URL or domain per line (max 30).'
                />
                <TagsField
                    label='Competitors named'
                    value={draft.competitors}
                    onChange={(v) => set('competitors', v.slice(0, 20))}
                    placeholder='Type a name and press Enter'
                />
                <div className='flex justify-end gap-2 pt-2'>
                    <Button size='dash' variant='outline' onClick={() => setDraft(blankManual(draft.questionId))}>
                        Clear
                    </Button>
                    <Button size='dash' type='submit' disabled={saving}>
                        {saving ? <Spinner className='size-4 text-white' /> : null}
                        Record result
                    </Button>
                </div>
            </form>
        </Card>
    );
}

'use client';

import { useState } from 'react';

import { CircleCheck, CircleX, ExternalLink, KeyRound, Plug, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { errorMessage } from '@/lib/admin-api/client';
import { useQuery } from '@/lib/admin-api/use-query';
import {
    type Connection,
    type ConnectionField,
    type ConnectionId,
    type ConnectionTestResult,
    visibilityApi,
    visibilityPaths
} from '@/lib/admin-api/visibility';
import { cn } from '@/lib/utils';

import { useConfirm } from '../confirm';
import { TextField } from '../fields';
import { Badge, Card, CardHeader, EmptyState, ErrorState, ListSkeleton, formatDate } from '../ui';

interface Help {
    text: string;
    quota: string;
    link?: { href: string; label: string };
    placeholders?: Record<string, string>;
}

const HELP: Record<ConnectionId, Help> = {
    gemini: {
        text: 'Create an API key in Google AI Studio. Used to ask Gemini (with Google Search grounding) your customer-style questions.',
        quota: 'The free tier has per-minute and per-day limits (the tracker caps itself at 400 checks a day); a paid plan raises them.',
        link: { href: 'https://aistudio.google.com/apikey', label: 'Google AI Studio' },
        placeholders: { model: 'gemini-2.5-flash' }
    },
    brave: {
        text: 'Create a subscription token for the Brave Search API (Search plan). Used to see where the site ranks in organic results.',
        quota: 'The free plan allows about 2,000 queries a month at 1 per second; the tracker stops at that limit.',
        link: { href: 'https://api-dashboard.search.brave.com/', label: 'Brave Search API dashboard' }
    },
    gsc: {
        text: 'Create a service account in Google Cloud, enable the Search Console API, download its JSON key, then add the service account email as a user of the property in Search Console. Paste the email and the private_key value here.',
        quota: 'Free. The API allows far more requests than the tracker uses (capped at 1,500 a day).',
        link: { href: 'https://search.google.com/search-console', label: 'Search Console' },
        placeholders: { siteUrl: 'sc-domain:example.co.uk', clientEmail: 'name@project.iam.gserviceaccount.com' }
    },
    bing: {
        text: 'In Bing Webmaster Tools open Settings > API access and generate an API key. The site must be verified in that account.',
        quota: 'Free. The tracker makes one request per 15 minutes at most and caps itself at 200 a day.',
        link: { href: 'https://www.bing.com/webmasters', label: 'Bing Webmaster Tools' },
        placeholders: { siteUrl: 'https://www.example.co.uk/ (defaults to your business domain)' }
    },
    business: {
        text: 'The domain and names the tracker looks for in answers and citations. Include common aliases such as the short name.',
        quota: 'Not an external service, so there is nothing to test.',
        placeholders: { domain: 'londonlanguageclub.co.uk', names: 'London Language Club, LLC' }
    }
};

const MASK = '••••';

function StatusBadge({ connection }: Readonly<{ connection: Connection }>) {
    if (connection.status === 'connected') return <Badge tone='success'>Connected</Badge>;
    if (connection.status === 'env') return <Badge tone='navy'>From server environment</Badge>;
    return <Badge tone='neutral'>Not configured</Badge>;
}

function placeholderFor(field: ConnectionField, help: Help): string {
    if (field.secret) {
        if (!field.configured) return 'Paste key';
        return field.hint ? `${MASK} ${field.hint}` : MASK;
    }
    return help.placeholders?.[field.name] ?? '';
}

function ConnectionCard({
    connection,
    onChange
}: Readonly<{ connection: Connection; onChange: (next: Connection) => void }>) {
    const confirm = useConfirm();
    const help = HELP[connection.id];
    const [draft, setDraft] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState<'save' | 'test' | 'remove' | null>(null);
    const [result, setResult] = useState<ConnectionTestResult | null>(null);

    const original = (f: ConnectionField) => (f.secret ? '' : (f.value ?? ''));
    const current = (f: ConnectionField) => draft[f.name] ?? original(f);
    const changed = connection.fields.filter((f) => draft[f.name] !== undefined && draft[f.name] !== original(f));
    const hasDatabaseValues = connection.fields.some((f) => f.source === 'database');

    const save = async () => {
        setBusy('save');
        try {
            const values: Record<string, string> = {};
            for (const f of changed) values[f.name] = (draft[f.name] ?? '').trim();
            const res = await visibilityApi.saveConnection(connection.id, values);
            onChange(res.data);
            setDraft({});
            setResult(null);
            toast.success(res.message);
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setBusy(null);
        }
    };

    const test = async () => {
        setBusy('test');
        setResult(null);
        try {
            const res = await visibilityApi.testConnection(connection.id);
            setResult(res.data);
            if (res.data.ok) toast.success(`${connection.label}: connection works`);
            else toast.error(`${connection.label}: ${res.data.message}`);
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setBusy(null);
        }
    };

    const remove = async () => {
        const ok = await confirm({
            title: `Remove saved ${connection.label} credentials?`,
            description:
                'Only the values saved in the dashboard are deleted. If the server environment has the same setting, it is used again.',
            confirmLabel: 'Remove',
            danger: true
        });
        if (!ok) return;
        setBusy('remove');
        try {
            const res = await visibilityApi.clearConnection(connection.id);
            onChange(res.data);
            setDraft({});
            setResult(null);
            toast.success(res.message);
        } catch (err) {
            toast.error(errorMessage(err));
        } finally {
            setBusy(null);
        }
    };

    return (
        <Card>
            <CardHeader
                title={
                    <span className='flex flex-wrap items-center gap-2'>
                        {connection.label}
                        <StatusBadge connection={connection} />
                    </span>
                }
                description={
                    connection.updatedAt
                        ? `Saved ${formatDate(connection.updatedAt, true)}${connection.updatedBy ? ` by ${connection.updatedBy}` : ''}`
                        : undefined
                }
                actions={<KeyRound className='size-5 text-navy' aria-hidden='true' />}
            />
            <form
                className='space-y-4 p-5'
                autoComplete='off'
                onSubmit={(e) => {
                    e.preventDefault();
                    if (changed.length > 0 && !busy) void save();
                }}>
                <div className='space-y-1 text-xs text-ink-muted'>
                    <p>{help.text}</p>
                    <p>{help.quota}</p>
                    {help.link ? (
                        <a
                            href={help.link.href}
                            target='_blank'
                            rel='noreferrer noopener'
                            className='inline-flex items-center gap-1 font-medium text-navy hover:underline'>
                            {help.link.label} <ExternalLink className='size-3' aria-hidden='true' />
                        </a>
                    ) : null}
                </div>

                {connection.fields.map((f) =>
                    f.name === 'privateKey' ? (
                        <div key={f.name} className='flex flex-col gap-1.5'>
                            <label htmlFor={`${connection.id}-${f.name}`} className='text-sm font-medium text-ink'>
                                {f.label}
                            </label>
                            <textarea
                                id={`${connection.id}-${f.name}`}
                                rows={3}
                                value={current(f)}
                                onChange={(e) => setDraft((d) => ({ ...d, [f.name]: e.target.value }))}
                                placeholder={placeholderFor(f, help)}
                                autoComplete='off'
                                spellCheck={false}
                                className={cn(
                                    'w-full rounded-control border border-dash-line bg-surface px-3 py-2 font-mono text-xs text-ink',
                                    'focus:border-navy focus:outline-none',
                                    current(f) && '[-webkit-text-security:disc]'
                                )}
                            />
                            <p className='text-xs text-ink-muted'>
                                {f.configured
                                    ? `Saved${f.source === 'env' ? ' in the server environment' : ''}. Leave empty to keep it; paste a new key to replace it.`
                                    : 'Paste the full private_key value, including the BEGIN and END lines.'}
                            </p>
                        </div>
                    ) : (
                        <TextField
                            key={f.name}
                            id={`${connection.id}-${f.name}`}
                            label={f.label}
                            type={f.secret ? 'password' : 'text'}
                            autoComplete={f.secret ? 'new-password' : 'off'}
                            spellCheck={false}
                            value={current(f)}
                            placeholder={placeholderFor(f, help)}
                            onChange={(e) => setDraft((d) => ({ ...d, [f.name]: e.target.value }))}
                            hint={
                                f.secret
                                    ? f.configured
                                        ? `Saved${f.source === 'env' ? ' in the server environment' : ''}. Leave empty to keep it; type a new key to replace it.`
                                        : undefined
                                    : f.source === 'env'
                                      ? 'Currently from the server environment; saving here overrides it.'
                                      : undefined
                            }
                        />
                    )
                )}

                {result ? (
                    <p
                        role='status'
                        className={cn(
                            'flex items-start gap-2 rounded-lg px-3 py-2 text-sm',
                            result.ok ? 'bg-success-soft text-success' : 'bg-crimson-soft text-crimson'
                        )}>
                        {result.ok ? (
                            <CircleCheck className='mt-0.5 size-4 shrink-0' aria-hidden='true' />
                        ) : (
                            <CircleX className='mt-0.5 size-4 shrink-0' aria-hidden='true' />
                        )}
                        <span>{result.message}</span>
                    </p>
                ) : null}

                <div className='flex flex-wrap gap-2'>
                    <Button type='submit' size='dash' disabled={changed.length === 0 || busy !== null}>
                        {busy === 'save' ? 'Saving...' : 'Save'}
                    </Button>
                    {connection.testable ? (
                        <Button
                            type='button'
                            variant='outline'
                            size='dash'
                            disabled={!connection.configured || changed.length > 0 || busy !== null}
                            title={changed.length > 0 ? 'Save your changes first' : undefined}
                            onClick={() => void test()}>
                            <Plug className='size-4' aria-hidden='true' />
                            {busy === 'test' ? 'Testing...' : 'Test connection'}
                        </Button>
                    ) : null}
                    {hasDatabaseValues ? (
                        <Button
                            type='button'
                            variant='dangerSoft'
                            size='dash'
                            disabled={busy !== null}
                            onClick={() => void remove()}>
                            <Trash2 className='size-4' aria-hidden='true' />
                            {busy === 'remove' ? 'Removing...' : 'Remove'}
                        </Button>
                    ) : null}
                </div>
            </form>
        </Card>
    );
}

export function ConnectionsTab() {
    const { can } = useAuth();
    const { data, error, refetch, setData } = useQuery<Connection[]>(
        can('admin') ? visibilityPaths.connections : null
    );

    if (!can('admin')) {
        return <EmptyState title='Admins only' description='Managing connections needs an admin account.' />;
    }
    if (error) return <ErrorState message={errorMessage(error)} onRetry={refetch} />;
    if (!data) return <ListSkeleton rows={4} />;

    const replace = (next: Connection) =>
        setData((list) => (list ? list.map((c) => (c.id === next.id ? next : c)) : list));

    return (
        <div className='space-y-4'>
            <p className='text-sm text-ink-muted'>
                Credentials saved here are encrypted at rest and never shown again; only the last four characters are
                displayed. They take priority over the server environment variables.
            </p>
            <div className='grid gap-6 xl:grid-cols-2'>
                {data.map((c) => (
                    <ConnectionCard key={c.id} connection={c} onChange={replace} />
                ))}
            </div>
        </div>
    );
}

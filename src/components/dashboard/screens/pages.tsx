'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ExternalLink, FileText, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { PageDoc } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import { Modal } from '../drawer';
import { Field, SelectField, TextField } from '../fields';
import { type Json, JsonNode } from '../json-editor';
import {
    BackLink,
    Badge,
    Card,
    EmptyState,
    ErrorState,
    ListSkeleton,
    PageHeader,
    PublishBadge,
    Spinner,
    Tabs,
    formatDate
} from '../ui';

export function PagesScreen() {
    const { data, loading, error, refetch } = useQuery<PageDoc[]>('/admin/pages');
    const router = useRouter();
    const [slug, setSlug] = useState<string | null>(null);

    const columns: Column<PageDoc>[] = [
        {
            key: 'title',
            header: 'Page',
            cell: (p) => (
                <span className='block min-w-0'>
                    <Link
                        href={`/dashboard/pages/${p.slug}`}
                        className='block truncate font-medium text-ink hover:text-navy'>
                        {p.title}
                    </Link>
                    <code className='text-xs text-ink-muted'>{p.slug}</code>
                </span>
            )
        },
        { key: 'path', header: 'Route', cell: (p) => p.path || '-' },
        { key: 'status', header: 'Status', cell: (p) => <PublishBadge published={p.status !== 'draft'} /> },
        { key: 'updated', header: 'Updated', hideOnMobile: true, cell: (p) => formatDate(p.updatedAt) },
        {
            key: 'actions',
            header: 'Actions',
            className: 'w-24',
            cell: (p) => (
                <Button asChild size='dashIcon' variant='ghost' aria-label={`Edit ${p.title}`}>
                    <Link href={`/dashboard/pages/${p.slug}`}>
                        <Pencil className='size-4' />
                    </Link>
                </Button>
            )
        }
    ];

    return (
        <>
            <PageHeader
                title='Pages'
                subtitle='Content of the website pages, edited section by section.'
                actions={
                    <Button size='dash' variant='navy' onClick={() => setSlug('')}>
                        <Plus className='size-4' /> New page
                    </Button>
                }
            />
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={6} />
            ) : data?.length ? (
                <DataTable columns={columns} rows={data} rowKey={(p) => p.slug} />
            ) : (
                <EmptyState icon={FileText} title='No pages yet' />
            )}
            <Modal
                open={slug !== null}
                onClose={() => setSlug(null)}
                title='New page'
                description='Use lowercase letters, numbers and hyphens.'
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setSlug(null)}>
                            Cancel
                        </Button>
                        <Button
                            size='dash'
                            variant='navy'
                            disabled={!slug?.trim()}
                            onClick={() => router.push(`/dashboard/pages/${slug?.trim()}`)}>
                            Continue
                        </Button>
                    </>
                }>
                <TextField
                    label='Page slug'
                    value={slug ?? ''}
                    autoFocus
                    onChange={(e) => setSlug(e.target.value.toLowerCase())}
                />
            </Modal>
        </>
    );
}

export function PageEditor({ slug }: Readonly<{ slug: string }>) {
    const router = useRouter();
    const { can } = useAuth();
    const confirm = useConfirm();
    const page = useQuery<PageDoc>(`/admin/pages/${slug}`);
    const notFound = page.error?.status === 404;
    const [title, setTitle] = useState('');
    const [path, setPath] = useState('');
    const [status, setStatus] = useState<'draft' | 'published'>('published');
    const [sections, setSections] = useState<Record<string, Json>>({});
    const [active, setActive] = useState('');
    const [raw, setRaw] = useState(false);
    const [rawText, setRawText] = useState('');
    const [rawError, setRawError] = useState('');
    const [newKey, setNewKey] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (page.data) {
            setTitle(page.data.title);
            setPath(page.data.path ?? '');
            setStatus(page.data.status ?? 'published');
            const s = (page.data.sections ?? {}) as Record<string, Json>;
            setSections(s);
            setActive((a) => (a && a in s ? a : (Object.keys(s)[0] ?? '')));
        }
    }, [page.data]);

    const keys = Object.keys(sections);
    const switchRaw = (on: boolean) => {
        if (on) {
            setRawText(JSON.stringify(sections[active] ?? null, null, 2));
            setRawError('');
        }
        setRaw(on);
    };
    const onRawChange = (text: string) => {
        setRawText(text);
        try {
            setSections((s) => ({ ...s, [active]: JSON.parse(text) as Json }));
            setRawError('');
        } catch (e) {
            setRawError(e instanceof Error ? e.message : 'Invalid JSON');
        }
    };

    const save = async () => {
        if (rawError) {
            toast.error('Fix the JSON error first');
            return;
        }
        if (!title.trim()) {
            setErrors({ title: 'Enter a title' });
            return;
        }
        setSaving(true);
        setErrors({});
        try {
            const result = await api.put<PageDoc>(`/admin/pages/${slug}`, {
                title: title.trim(),
                ...(path.trim() ? { path: path.trim() } : {}),
                status,
                sections
            });
            toast.success('Page saved');
            page.setData(() => result.data);
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const remove = async () => {
        if (
            !(await confirm({
                title: `Delete the "${slug}" page?`,
                description: 'Its content is removed from the database.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/pages/${slug}`);
            toast.success('Page deleted');
            router.replace('/dashboard/pages');
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    if (page.error && !notFound) return <ErrorState message={page.error.message} onRetry={page.refetch} />;
    if (!page.data && !notFound) {
        return (
            <div className='flex justify-center py-20'>
                <Spinner className='size-8' />
            </div>
        );
    }

    return (
        <>
            <BackLink href='/dashboard/pages'>Back to pages</BackLink>
            <PageHeader
                title={notFound ? `New page: ${slug}` : title || slug}
                meta={<Badge>{slug}</Badge>}
                subtitle={path ? `Route ${path}` : undefined}
                actions={
                    <>
                        {path && path.startsWith('/') && !path.includes('[') ? (
                            <Button asChild size='dash' variant='outline'>
                                <a href={path} target='_blank' rel='noreferrer'>
                                    <ExternalLink className='size-4' /> View
                                </a>
                            </Button>
                        ) : null}
                        {!notFound && can('admin') ? (
                            <Button size='dash' variant='dangerSoft' onClick={() => void remove()}>
                                <Trash2 className='size-4' /> Delete
                            </Button>
                        ) : null}
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                            Save page
                        </Button>
                    </>
                }
            />
            <Card className='mb-6 grid gap-4 p-5 md:grid-cols-3'>
                <TextField
                    label='Title'
                    required
                    value={title}
                    error={errors.title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextField
                    label='Route'
                    value={path}
                    error={errors.path}
                    hint='Where the page lives, e.g. /about-us'
                    onChange={(e) => setPath(e.target.value)}
                />
                <SelectField
                    label='Status'
                    value={status}
                    options={[
                        { value: 'published', label: 'Published' },
                        { value: 'draft', label: 'Draft' }
                    ]}
                    onChange={(e) => setStatus(e.target.value as typeof status)}
                />
            </Card>

            <div className='mb-3 flex flex-wrap items-center gap-3'>
                {keys.length ? (
                    <Tabs
                        value={active}
                        onChange={(k) => {
                            setActive(k);
                            setRaw(false);
                        }}
                        items={keys.map((k) => ({ value: k, label: k }))}
                        className='max-w-full'
                    />
                ) : null}
                <Button size='dash' variant='outline' onClick={() => setNewKey('')}>
                    <Plus className='size-4' /> Add section
                </Button>
            </div>

            {active && active in sections ? (
                <Card className='p-5'>
                    <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
                        <h2 className='font-heading text-base font-semibold text-ink'>{active}</h2>
                        <div className='flex gap-2'>
                            <Button size='dash' variant={raw ? 'navy' : 'outline'} onClick={() => switchRaw(!raw)}>
                                {raw ? 'Form view' : 'Edit as JSON'}
                            </Button>
                            <Button
                                size='dash'
                                variant='dangerSoft'
                                onClick={async () => {
                                    if (
                                        !(await confirm({
                                            title: `Remove section "${active}"?`,
                                            description: 'It is removed when you save the page.',
                                            danger: true
                                        }))
                                    )
                                        return;
                                    const next = { ...sections };
                                    delete next[active];
                                    setSections(next);
                                    setActive(Object.keys(next)[0] ?? '');
                                }}>
                                <Trash2 className='size-4' /> Remove section
                            </Button>
                        </div>
                    </div>
                    {raw ? (
                        <Field error={rawError ? `Invalid JSON: ${rawError}` : undefined}>
                            <textarea
                                value={rawText}
                                onChange={(e) => onRawChange(e.target.value)}
                                spellCheck={false}
                                rows={22}
                                aria-label='Section JSON'
                                aria-invalid={rawError ? true : undefined}
                                className='w-full rounded-control border border-line bg-surface px-3 py-2 font-mono text-xs focus:border-navy focus:outline-none aria-invalid:border-crimson'
                            />
                        </Field>
                    ) : (
                        <JsonNode
                            name={active}
                            value={sections[active] as Json}
                            onChange={(v) => setSections((s) => ({ ...s, [active]: v }))}
                        />
                    )}
                </Card>
            ) : (
                <EmptyState icon={FileText} title='No sections' description='Add a section to start editing content.' />
            )}

            <Modal
                open={newKey !== null}
                onClose={() => setNewKey(null)}
                title='Add section'
                description='A section key is an identifier such as homeAbout.'
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setNewKey(null)}>
                            Cancel
                        </Button>
                        <Button
                            size='dash'
                            variant='navy'
                            disabled={!newKey || !/^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(newKey)}
                            onClick={() => {
                                if (!newKey) return;
                                setSections((s) => ({ ...s, [newKey]: {} }));
                                setActive(newKey);
                                setRaw(false);
                                setNewKey(null);
                            }}>
                            Add
                        </Button>
                    </>
                }>
                <TextField
                    label='Section key'
                    value={newKey ?? ''}
                    autoFocus
                    onChange={(e) => setNewKey(e.target.value)}
                />
            </Modal>
        </>
    );
}

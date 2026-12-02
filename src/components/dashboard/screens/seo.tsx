'use client';

import { useState } from 'react';

import Link from 'next/link';

import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { api, errorMessage } from '@/lib/admin-api/client';
import type { PageSeo } from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import {
    Badge,
    EmptyState,
    ErrorState,
    FilterSelect,
    ListSkeleton,
    PageHeader,
    Pagination,
    SearchInput,
    Tabs,
    Toolbar,
    formatDate
} from '../ui';

const LIMIT = 50;
type Type = '' | 'page' | 'course' | 'course-category' | 'blog';

export default function SeoScreen() {
    const confirm = useConfirm();
    const [search, setSearch] = useState('');
    const [type, setType] = useState<Type>('');
    const [indexable, setIndexable] = useState('');
    const [page, setPage] = useState(1);
    const debounced = useDebounced(search);
    const { data, meta, loading, error, refetch } = useQuery<PageSeo[]>('/admin/seo', {
        search: debounced,
        type,
        indexable,
        page,
        limit: LIMIT
    });
    const types = (meta?.types ?? {}) as Record<string, number>;
    const sum = Object.values(types).reduce((a, b) => a + b, 0);

    const reset =
        <T,>(set: (value: T) => void) =>
        (value: T) => {
            set(value);
            setPage(1);
        };

    const remove = async (row: PageSeo) => {
        if (
            !(await confirm({
                title: `Delete the SEO entry for ${row.pageSlug}?`,
                description: 'The page falls back to its default metadata.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/seo/${row._id}`);
            toast.success('SEO entry deleted');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    return (
        <>
            <PageHeader
                title='SEO'
                subtitle='Per-page metadata: titles, descriptions, Open Graph, Twitter cards, JSON-LD schema, canonical and hreflang, sitemap settings.'
                actions={
                    <Button asChild size='dash' variant='navy'>
                        <Link href='/dashboard/seo/new'>
                            <Plus className='size-4' /> New entry
                        </Link>
                    </Button>
                }
            />
            <Toolbar>
                <Tabs<Type>
                    value={type}
                    onChange={reset(setType)}
                    items={[
                        { value: '', label: 'All', count: meta ? sum : undefined },
                        { value: 'page', label: 'Pages', count: meta ? types.page : undefined },
                        { value: 'course', label: 'Courses', count: meta ? types.course : undefined },
                        {
                            value: 'course-category',
                            label: 'Categories',
                            count: meta ? types['course-category'] : undefined
                        },
                        { value: 'blog', label: 'Blog', count: meta ? types.blog : undefined }
                    ]}
                />
                <SearchInput
                    value={search}
                    onChange={reset(setSearch)}
                    placeholder='Search by slug or title'
                    className='sm:ml-auto'
                />
                <FilterSelect
                    label='Indexing'
                    value={indexable}
                    onChange={reset(setIndexable)}
                    options={[
                        { value: '', label: 'Indexing: any' },
                        { value: 'true', label: 'Indexable' },
                        { value: 'false', label: 'Noindex' }
                    ]}
                />
            </Toolbar>
            <p className='mb-3 type-small text-ink-muted'>{meta?.total ?? '...'} entries</p>

            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={8} />
            ) : data?.length ? (
                <>
                    <ul className='flex flex-col gap-3'>
                        {data.map((row) => (
                            <li
                                key={row._id}
                                className='flex items-center gap-3 rounded-xl border border-dash-line bg-surface px-4 py-3 shadow-card transition-shadow hover:shadow-raised'>
                                <div className='min-w-0 flex-1'>
                                    <Link
                                        href={`/dashboard/seo/${row._id}`}
                                        className='block truncate font-medium text-ink hover:text-navy'>
                                        {row.metaTitle}
                                    </Link>
                                    <div className='mt-1 flex flex-wrap items-center gap-1.5'>
                                        <code className='max-w-full truncate rounded bg-surface-soft px-1.5 py-0.5 font-mono text-xs text-ink'>
                                            {row.pageSlug}
                                        </code>
                                        <Badge>{row.locale}</Badge>
                                        <Badge tone={row.isActive === false ? 'neutral' : 'success'}>
                                            {row.isActive === false ? 'Inactive' : 'Active'}
                                        </Badge>
                                        {row.sitemapEnabled !== false ? <Badge tone='navy'>Sitemap</Badge> : null}
                                        {row.robotsIndex === false ? <Badge tone='danger'>Noindex</Badge> : null}
                                        <span className='text-xs text-ink-muted'>
                                            Updated {formatDate(row.updatedAt)}
                                        </span>
                                    </div>
                                </div>
                                <div className='flex shrink-0 items-center'>
                                    <Button
                                        asChild
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label={`Open ${row.pageSlug} on the website`}>
                                        <a href={row.pageSlug} target='_blank' rel='noreferrer'>
                                            <ExternalLink className='size-4' />
                                        </a>
                                    </Button>
                                    <Button asChild size='dashIcon' variant='ghost' aria-label={`Edit ${row.pageSlug}`}>
                                        <Link href={`/dashboard/seo/${row._id}`}>
                                            <Pencil className='size-4' />
                                        </Link>
                                    </Button>
                                    <Button
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label={`Delete ${row.pageSlug}`}
                                        className='hover:bg-crimson-soft hover:text-crimson'
                                        onClick={() => void remove(row)}>
                                        <Trash2 className='size-4' />
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <Pagination
                        page={meta?.page ?? 1}
                        totalPages={meta?.totalPages ?? 1}
                        total={meta?.total ?? 0}
                        limit={LIMIT}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState
                    icon={Search}
                    title='No SEO entries match'
                    description='Change the search or filters, or create a new entry.'
                />
            )}
        </>
    );
}

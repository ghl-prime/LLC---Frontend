'use client';

import { useState } from 'react';

import Link from 'next/link';

import { BookOpen, ExternalLink, ImageIcon, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { api, assetUrl, errorMessage } from '@/lib/admin-api/client';
import type { BlogListItem } from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import {
    Badge,
    EmptyState,
    ErrorState,
    FilterSelect,
    ListSkeleton,
    PageHeader,
    Pagination,
    PublishBadge,
    SearchInput,
    Tabs,
    Toolbar,
    formatDate
} from '../ui';

const LIMIT = 25;

interface BlogMeta {
    categories: { name: string; count: number }[];
}

type Status = '' | 'published' | 'draft';

export default function BlogScreen() {
    const confirm = useConfirm();
    const [status, setStatus] = useState<Status>('');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [sort, setSort] = useState('-updated');
    const [page, setPage] = useState(1);
    const debounced = useDebounced(search);
    const meta = useQuery<BlogMeta>('/admin/blog/meta');
    const {
        data,
        meta: pageMeta,
        loading,
        error,
        refetch,
        setData
    } = useQuery<BlogListItem[]>('/admin/blog', {
        status,
        search: debounced,
        category,
        sort,
        page,
        limit: LIMIT
    });
    const totals = (pageMeta?.totals ?? {}) as Record<string, number>;
    const all = (totals.published ?? 0) + (totals.draft ?? 0);

    const reset =
        <T,>(set: (value: T) => void) =>
        (value: T) => {
            set(value);
            setPage(1);
        };

    const toggle = async (post: BlogListItem) => {
        const next = post.status === 'published' ? 'draft' : 'published';
        try {
            const result = await api.patch<BlogListItem>(`/admin/blog/${post._id}`, { status: next });
            setData(
                (rows) =>
                    rows?.map((r) =>
                        r._id === post._id
                            ? { ...r, status: result.data.status, publishedAt: result.data.publishedAt }
                            : r
                    ) ?? null
            );
            toast.success(next === 'published' ? 'Post published' : 'Post moved to drafts');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const remove = async (post: BlogListItem) => {
        if (!(await confirm({ title: `Delete "${post.title}"?`, description: 'This cannot be undone.', danger: true })))
            return;
        try {
            await api.delete(`/admin/blog/${post._id}`);
            toast.success('Post deleted');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const columns: Column<BlogListItem>[] = [
        {
            key: 'title',
            header: 'Post',
            className: 'min-w-[14rem]',
            cell: (p) => (
                <div className='flex items-center gap-3'>
                    <span className='flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-soft'>
                        {p.coverImage?.src ? (
                            // eslint-disable-next-line @next/next/no-img-element -- admin thumbnails, arbitrary origins
                            <img src={assetUrl(p.coverImage.src)} alt='' className='size-full object-cover' />
                        ) : (
                            <ImageIcon className='size-5 text-ink-muted/60' aria-hidden='true' />
                        )}
                    </span>
                    <span className='min-w-0 text-left'>
                        <Link
                            href={`/dashboard/blog/${p._id}`}
                            className='block truncate font-medium text-ink hover:text-navy'>
                            {p.title}
                        </Link>
                        <span className='block truncate text-xs text-ink-muted'>/blog/{p.slug}</span>
                    </span>
                </div>
            )
        },
        {
            key: 'category',
            header: 'Category',
            cell: (p) => (p.category ? <Badge tone='navy'>{p.category}</Badge> : '-')
        },
        { key: 'author', header: 'Author', hideOnMobile: true, cell: (p) => p.author || '-' },
        {
            key: 'status',
            header: 'Status',
            cell: (p) => (
                <button
                    type='button'
                    onClick={() => void toggle(p)}
                    title={p.status === 'published' ? 'Click to unpublish' : 'Click to publish'}
                    aria-label={`${p.status === 'published' ? 'Unpublish' : 'Publish'} ${p.title}`}>
                    <PublishBadge published={p.status === 'published'} />
                </button>
            )
        },
        {
            key: 'published',
            header: 'Published',
            className: 'whitespace-nowrap',
            hideOnMobile: true,
            cell: (p) => formatDate(p.publishedAt)
        },
        {
            key: 'updated',
            header: 'Updated',
            className: 'whitespace-nowrap',
            hideOnMobile: true,
            cell: (p) => formatDate(p.updatedAt)
        },
        {
            key: 'actions',
            header: 'Actions',
            className: 'w-36 whitespace-nowrap',
            cell: (p) => (
                <div className='flex'>
                    <Button asChild size='dashIcon' variant='ghost' aria-label={`Edit ${p.title}`}>
                        <Link href={`/dashboard/blog/${p._id}`}>
                            <Pencil className='size-4' />
                        </Link>
                    </Button>
                    <Button asChild size='dashIcon' variant='ghost' aria-label='View on the website'>
                        <a href={`/blog/${p.slug}`} target='_blank' rel='noreferrer'>
                            <ExternalLink className='size-4' />
                        </a>
                    </Button>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Delete ${p.title}`}
                        className='hover:bg-crimson-soft hover:text-crimson'
                        onClick={() => void remove(p)}>
                        <Trash2 className='size-4' />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <>
            <PageHeader
                title='Blog'
                subtitle='Write, edit and publish articles. Drafts are not visible on the website.'
                actions={
                    <Button asChild size='dash' variant='navy'>
                        <Link href='/dashboard/blog/new'>
                            <Plus className='size-4' /> New post
                        </Link>
                    </Button>
                }
            />
            <Toolbar>
                <Tabs<Status>
                    value={status}
                    onChange={reset(setStatus)}
                    items={[
                        { value: '', label: 'All', count: pageMeta ? all : undefined },
                        {
                            value: 'published',
                            label: 'Published',
                            count: pageMeta ? (totals.published ?? 0) : undefined
                        },
                        { value: 'draft', label: 'Drafts', count: pageMeta ? (totals.draft ?? 0) : undefined }
                    ]}
                />
                <SearchInput value={search} onChange={reset(setSearch)} placeholder='Search by title...' />
                <FilterSelect
                    label='Category'
                    value={category}
                    onChange={reset(setCategory)}
                    options={[
                        { value: '', label: 'All categories' },
                        ...(meta.data?.categories ?? []).map((c) => ({
                            value: c.name,
                            label: `${c.name} (${c.count})`
                        }))
                    ]}
                />
                <FilterSelect
                    label='Sort'
                    value={sort}
                    onChange={reset(setSort)}
                    options={[
                        { value: '-updated', label: 'Recently updated' },
                        { value: '-published', label: 'Newest published' },
                        { value: 'published', label: 'Oldest published' },
                        { value: 'title', label: 'Title A-Z' },
                        { value: '-title', label: 'Title Z-A' }
                    ]}
                />
            </Toolbar>
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton />
            ) : data?.length ? (
                <>
                    <DataTable columns={columns} rows={data} rowKey={(p) => p._id} />
                    <Pagination
                        page={pageMeta?.page ?? 1}
                        totalPages={pageMeta?.totalPages ?? 1}
                        total={pageMeta?.total ?? 0}
                        limit={LIMIT}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState
                    icon={BookOpen}
                    title='No posts match'
                    description='Try another search or write a new post.'
                />
            )}
        </>
    );
}

'use client';

import { useState } from 'react';

import Link from 'next/link';

import { ExternalLink, GraduationCap, ImageIcon, Pencil, Plus, Tags, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { api, assetUrl, errorMessage } from '@/lib/admin-api/client';
import type { CourseCategory, CourseListItem } from '@/lib/admin-api/types';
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
    Toolbar,
    formatDate
} from '../ui';

const LIMIT = 25;

interface CourseMeta {
    levels: { level: string; count: number }[];
    totals: { total: number; published: number; draft: number };
}

export default function CoursesScreen() {
    const confirm = useConfirm();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [level, setLevel] = useState('');
    const [status, setStatus] = useState('');
    const [featured, setFeatured] = useState('');
    const [sort, setSort] = useState('order');
    const [page, setPage] = useState(1);
    const debounced = useDebounced(search);

    const categories = useQuery<CourseCategory[]>('/admin/course-categories');
    const meta = useQuery<CourseMeta>('/admin/courses/meta');
    const {
        data,
        meta: pageMeta,
        loading,
        error,
        refetch,
        setData
    } = useQuery<CourseListItem[]>('/admin/courses', {
        search: debounced,
        category,
        level,
        isPublished: status,
        featured,
        sort,
        page,
        limit: LIMIT
    });

    const reset =
        <T,>(set: (value: T) => void) =>
        (value: T) => {
            set(value);
            setPage(1);
        };

    const togglePublished = async (course: CourseListItem) => {
        const next = !course.isPublished;
        setData((rows) => rows?.map((r) => (r._id === course._id ? { ...r, isPublished: next } : r)) ?? null);
        try {
            await api.patch(`/admin/courses/${course._id}`, { isPublished: next });
            toast.success(next ? 'Course published' : 'Course hidden from the website');
            meta.refetch();
        } catch (e) {
            setData((rows) => rows?.map((r) => (r._id === course._id ? { ...r, isPublished: !next } : r)) ?? null);
            toast.error(errorMessage(e));
        }
    };

    const remove = async (course: CourseListItem) => {
        const ok = await confirm({
            title: `Delete "${course.title}"?`,
            description: 'The course page will disappear from the website. This cannot be undone.',
            danger: true
        });
        if (!ok) return;
        try {
            await api.delete(`/admin/courses/${course._id}`);
            toast.success('Course deleted');
            refetch();
            meta.refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const columns: Column<CourseListItem>[] = [
        {
            key: 'title',
            header: 'Course',
            className: 'min-w-[14rem]',
            cell: (c) => (
                <div className='flex items-center gap-3'>
                    <span className='flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-soft'>
                        {c.image?.src ? (
                            // eslint-disable-next-line @next/next/no-img-element -- admin thumbnails, arbitrary origins
                            <img src={assetUrl(c.image.src)} alt='' className='size-full object-cover' />
                        ) : (
                            <ImageIcon className='size-5 text-ink-muted/60' aria-hidden='true' />
                        )}
                    </span>
                    <span className='min-w-0 text-left'>
                        <Link
                            href={`/dashboard/courses/${c._id}`}
                            className='block truncate font-medium text-ink hover:text-navy'>
                            {c.title}
                        </Link>
                        <span className='block truncate text-xs text-ink-muted'>/course/{c.slug}</span>
                    </span>
                </div>
            )
        },
        { key: 'category', header: 'Category', cell: (c) => <Badge tone='navy'>{c.category}</Badge> },
        { key: 'level', header: 'Level', cell: (c) => c.level || '-' },
        {
            key: 'featured',
            header: 'Featured',
            hideOnMobile: true,
            cell: (c) =>
                c.featuredOrder === null || c.featuredOrder === undefined ? (
                    '-'
                ) : (
                    <Badge tone='coral'>Home #{c.featuredOrder}</Badge>
                )
        },
        {
            key: 'status',
            header: 'Status',
            cell: (c) => (
                <button
                    type='button'
                    onClick={() => void togglePublished(c)}
                    title={c.isPublished ? 'Click to hide' : 'Click to publish'}
                    aria-label={`${c.isPublished ? 'Hide' : 'Publish'} ${c.title}`}>
                    <PublishBadge published={c.isPublished} labels={['Published', 'Hidden']} />
                </button>
            )
        },
        {
            key: 'updated',
            header: 'Updated',
            className: 'whitespace-nowrap',
            hideOnMobile: true,
            cell: (c) => formatDate(c.updatedAt)
        },
        {
            key: 'actions',
            header: 'Actions',
            className: 'w-36 whitespace-nowrap',
            cell: (c) => (
                <div className='flex items-center gap-1'>
                    <Button asChild size='dashIcon' variant='ghost' aria-label={`Edit ${c.title}`}>
                        <Link href={`/dashboard/courses/${c._id}`}>
                            <Pencil className='size-4' />
                        </Link>
                    </Button>
                    <Button asChild size='dashIcon' variant='ghost' aria-label={`View ${c.title} on the website`}>
                        <a href={`/course/${c.slug}`} target='_blank' rel='noreferrer'>
                            <ExternalLink className='size-4' />
                        </a>
                    </Button>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Delete ${c.title}`}
                        onClick={() => void remove(c)}
                        className='hover:bg-crimson-soft hover:text-crimson'>
                        <Trash2 className='size-4' />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <>
            <PageHeader
                title='Course Management'
                subtitle='Each course page as it appears on the website. Search, filter, publish or edit.'
                meta={meta.data ? <Badge tone='navy'>{meta.data.totals.total} courses</Badge> : null}
                actions={
                    <>
                        <Button asChild size='dash' variant='outline'>
                            <Link href='/dashboard/courses/categories'>
                                <Tags className='size-4' />
                                Categories
                            </Link>
                        </Button>
                        <Button asChild size='dash' variant='navy'>
                            <Link href='/dashboard/courses/new'>
                                <Plus className='size-4' />
                                Add course
                            </Link>
                        </Button>
                    </>
                }
            />
            <Toolbar>
                <SearchInput value={search} onChange={reset(setSearch)} placeholder='Search by title or category...' />
                <FilterSelect
                    label='Category'
                    value={category}
                    onChange={reset(setCategory)}
                    options={[
                        { value: '', label: 'All categories' },
                        ...(categories.data ?? []).map((c) => ({ value: c.name, label: c.name }))
                    ]}
                />
                <FilterSelect
                    label='Level'
                    value={level}
                    onChange={reset(setLevel)}
                    options={[
                        { value: '', label: 'All levels' },
                        ...(meta.data?.levels ?? []).map((l) => ({ value: l.level, label: `${l.level} (${l.count})` }))
                    ]}
                />
                <FilterSelect
                    label='Status'
                    value={status}
                    onChange={reset(setStatus)}
                    options={[
                        { value: '', label: 'Any status' },
                        { value: 'true', label: 'Published' },
                        { value: 'false', label: 'Hidden' }
                    ]}
                />
                <FilterSelect
                    label='Featured on Home'
                    value={featured}
                    onChange={reset(setFeatured)}
                    options={[
                        { value: '', label: 'Featured: any' },
                        { value: 'true', label: 'Featured only' },
                        { value: 'false', label: 'Not featured' }
                    ]}
                />
                <FilterSelect
                    label='Sort'
                    value={sort}
                    onChange={reset(setSort)}
                    options={[
                        { value: 'order', label: 'Directory order' },
                        { value: 'title', label: 'Title A-Z' },
                        { value: '-title', label: 'Title Z-A' },
                        { value: '-updated', label: 'Recently updated' },
                        { value: 'updated', label: 'Least recently updated' }
                    ]}
                />
            </Toolbar>

            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton />
            ) : data && data.length ? (
                <>
                    <DataTable columns={columns} rows={data} rowKey={(c) => c._id} />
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
                    icon={GraduationCap}
                    title='No courses match'
                    description='Try a different search or clear the filters.'
                    action={
                        <Button asChild size='dash' variant='navy'>
                            <Link href='/dashboard/courses/new'>Add course</Link>
                        </Button>
                    }
                />
            )}
        </>
    );
}

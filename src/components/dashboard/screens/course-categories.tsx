'use client';

import { useState } from 'react';

import { Pencil, Plus, Tags, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { CourseCategory } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import { Modal } from '../drawer';
import { SwitchField, TextAreaField, TextField } from '../fields';
import { cleanSeo, slugify } from '../seo-block';
import { BackLink, Badge, EmptyState, ErrorState, ListSkeleton, PageHeader, Spinner } from '../ui';

interface Draft {
    _id?: string;
    name: string;
    slug: string;
    description: string;
    order: string;
    showOnHome: boolean;
    homeOrder: string;
    isActive: boolean;
    metaTitle: string;
    metaDescription: string;
}

const blank = (): Draft => ({
    name: '',
    slug: '',
    description: '',
    order: '0',
    showOnHome: false,
    homeOrder: '',
    isActive: true,
    metaTitle: '',
    metaDescription: ''
});

const toDraft = (c: CourseCategory): Draft => ({
    _id: c._id,
    name: c.name,
    slug: c.slug,
    description: c.description ?? '',
    order: String(c.order ?? 0),
    showOnHome: !!c.showOnHome,
    homeOrder: c.homeOrder?.toString() ?? '',
    isActive: c.isActive !== false,
    metaTitle: c.seo?.metaTitle ?? '',
    metaDescription: c.seo?.metaDescription ?? ''
});

export default function CourseCategoriesScreen() {
    const confirm = useConfirm();
    const { data, loading, error, refetch } = useQuery<CourseCategory[]>('/admin/course-categories');
    const [draft, setDraft] = useState<Draft | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    const save = async () => {
        if (!draft) return;
        const int = (v: string) => Math.max(0, Math.round(Number(v) || 0));
        const body = {
            name: draft.name.trim(),
            slug: draft.slug.trim(),
            description: draft.description.trim() || undefined,
            order: int(draft.order),
            showOnHome: draft.showOnHome,
            homeOrder: draft.showOnHome ? int(draft.homeOrder) : null,
            isActive: draft.isActive,
            seo: cleanSeo({ metaTitle: draft.metaTitle, metaDescription: draft.metaDescription, robotsIndex: true })
        };
        setSaving(true);
        setErrors({});
        try {
            if (draft._id) await api.patch(`/admin/course-categories/${draft._id}`, body);
            else await api.post('/admin/course-categories', body);
            toast.success(draft._id ? 'Category saved' : 'Category created');
            setDraft(null);
            refetch();
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const remove = async (c: CourseCategory) => {
        if (
            !(await confirm({
                title: `Delete "${c.name}"?`,
                description: 'Only categories with no courses can be deleted.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/course-categories/${c._id}`);
            toast.success('Category deleted');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const columns: Column<CourseCategory>[] = [
        { key: 'name', header: 'Category', cell: (c) => <span className='font-medium'>{c.name}</span> },
        { key: 'slug', header: 'Slug', cell: (c) => <span className='text-ink-muted'>{c.slug}</span> },
        { key: 'order', header: 'Order', cell: (c) => c.order ?? 0 },
        {
            key: 'home',
            header: 'On Home',
            cell: (c) => (c.showOnHome ? <Badge tone='coral'>Chip #{c.homeOrder ?? 0}</Badge> : '-')
        },
        {
            key: 'active',
            header: 'Status',
            cell: (c) => (
                <Badge tone={c.isActive === false ? 'neutral' : 'success'}>
                    {c.isActive === false ? 'Hidden' : 'Active'}
                </Badge>
            )
        },
        {
            key: 'actions',
            header: 'Actions',
            className: 'w-24',
            cell: (c) => (
                <div className='flex'>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Edit ${c.name}`}
                        onClick={() => {
                            setErrors({});
                            setDraft(toDraft(c));
                        }}>
                        <Pencil className='size-4' />
                    </Button>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Delete ${c.name}`}
                        className='hover:bg-crimson-soft hover:text-crimson'
                        onClick={() => void remove(c)}>
                        <Trash2 className='size-4' />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <>
            <BackLink href='/dashboard/courses'>Back to courses</BackLink>
            <PageHeader
                title='Course categories'
                subtitle='Subject groups used by the Courses directory and the Home page chips. Renaming a category renames it on every course.'
                actions={
                    <Button
                        size='dash'
                        variant='navy'
                        onClick={() => {
                            setErrors({});
                            setDraft(blank());
                        }}>
                        <Plus className='size-4' /> Add category
                    </Button>
                }
            />
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={5} />
            ) : data?.length ? (
                <DataTable columns={columns} rows={data} rowKey={(c) => c._id} />
            ) : (
                <EmptyState icon={Tags} title='No categories yet' />
            )}

            <Modal
                open={draft !== null}
                onClose={() => setDraft(null)}
                title={draft?._id ? 'Edit category' : 'New category'}
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setDraft(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : null}
                            Save
                        </Button>
                    </>
                }>
                {draft ? (
                    <div className='flex flex-col gap-4'>
                        <TextField
                            label='Name'
                            required
                            value={draft.name}
                            error={errors.name}
                            onChange={(e) =>
                                setDraft({
                                    ...draft,
                                    name: e.target.value,
                                    ...(draft._id ? {} : { slug: slugify(e.target.value) })
                                })
                            }
                        />
                        <TextField
                            label='Slug'
                            required
                            value={draft.slug}
                            error={errors.slug}
                            onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                        />
                        <TextAreaField
                            label='Description'
                            rows={3}
                            value={draft.description}
                            error={errors.description}
                            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                        />
                        <TextField
                            label='Display order'
                            type='number'
                            min={0}
                            value={draft.order}
                            error={errors.order}
                            onChange={(e) => setDraft({ ...draft, order: e.target.value })}
                        />
                        <SwitchField
                            label='Show as a chip on the Home page'
                            checked={draft.showOnHome}
                            onChange={(v) => setDraft({ ...draft, showOnHome: v })}
                        />
                        {draft.showOnHome ? (
                            <TextField
                                label='Home chip position'
                                type='number'
                                min={0}
                                value={draft.homeOrder}
                                onChange={(e) => setDraft({ ...draft, homeOrder: e.target.value })}
                            />
                        ) : null}
                        <SwitchField
                            label='Active'
                            description='Inactive categories are hidden on the website.'
                            checked={draft.isActive}
                            onChange={(v) => setDraft({ ...draft, isActive: v })}
                        />
                        <TextField
                            label='Meta title'
                            value={draft.metaTitle}
                            onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })}
                        />
                        <TextAreaField
                            label='Meta description'
                            rows={2}
                            value={draft.metaDescription}
                            onChange={(e) => setDraft({ ...draft, metaDescription: e.target.value })}
                        />
                    </div>
                ) : null}
            </Modal>
        </>
    );
}

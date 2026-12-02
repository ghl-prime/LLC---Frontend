'use client';

import { useState } from 'react';

import { Pencil, Plus, Quote, Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, assetUrl, errorMessage } from '@/lib/admin-api/client';
import type { Testimonial } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { Modal } from '../drawer';
import { SelectField, SwitchField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { Badge, EmptyState, ErrorState, ListSkeleton, PageHeader, Spinner, formatDate } from '../ui';

interface Draft {
    _id?: string;
    name: string;
    avatarUrl: string;
    rating: string;
    reviewedAt: string;
    text: string;
    source: 'google' | 'manual';
    sourceUrl: string;
    avatarTone: 'navy' | 'coral';
    order: string;
    isPublished: boolean;
}

const blank = (): Draft => ({
    name: '',
    avatarUrl: '',
    rating: '5',
    reviewedAt: new Date().toISOString().slice(0, 10),
    text: '',
    source: 'manual',
    sourceUrl: '',
    avatarTone: 'navy',
    order: '0',
    isPublished: true
});

const toDraft = (t: Testimonial): Draft => ({
    _id: t._id,
    name: t.name,
    avatarUrl: t.avatarUrl ?? '',
    rating: String(t.rating ?? 5),
    reviewedAt: t.reviewedAt ? t.reviewedAt.slice(0, 10) : '',
    text: t.text,
    source: t.source ?? 'manual',
    sourceUrl: t.sourceUrl ?? '',
    avatarTone: t.avatarTone ?? 'navy',
    order: String(t.order ?? 0),
    isPublished: t.isPublished !== false
});

function Stars({ value }: Readonly<{ value: number }>) {
    return (
        <span className='inline-flex' aria-label={`${value} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className={`size-4 ${n <= value ? 'fill-star text-star' : 'text-track'}`} />
            ))}
        </span>
    );
}

export default function TestimonialsScreen() {
    const confirm = useConfirm();
    const { data, loading, error, refetch, setData } = useQuery<Testimonial[]>('/admin/testimonials');
    const [draft, setDraft] = useState<Draft | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    const save = async () => {
        if (!draft) return;
        const next: Record<string, string> = {};
        if (!draft.name.trim()) next.name = 'Enter the reviewer name';
        setErrors(next);
        if (Object.keys(next).length) return;
        const body = {
            name: draft.name.trim(),
            text: draft.text.trim(),
            rating: Math.min(5, Math.max(1, Math.round(Number(draft.rating) || 5))),
            ...(draft.reviewedAt ? { reviewedAt: draft.reviewedAt } : {}),
            source: draft.source,
            ...(draft.sourceUrl.trim() ? { sourceUrl: draft.sourceUrl.trim() } : {}),
            avatarTone: draft.avatarTone,
            ...(draft.avatarUrl.trim() ? { avatarUrl: draft.avatarUrl.trim() } : {}),
            order: Math.max(0, Math.round(Number(draft.order) || 0)),
            isPublished: draft.isPublished
        };
        setSaving(true);
        try {
            if (draft._id) await api.patch(`/admin/testimonials/${draft._id}`, body);
            else await api.post('/admin/testimonials', body);
            toast.success(draft._id ? 'Testimonial saved' : 'Testimonial added');
            setDraft(null);
            refetch();
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const togglePublished = async (t: Testimonial) => {
        const next = t.isPublished === false;
        setData((rows) => rows?.map((r) => (r._id === t._id ? { ...r, isPublished: next } : r)) ?? null);
        try {
            await api.patch(`/admin/testimonials/${t._id}`, { isPublished: next });
            toast.success(next ? 'Published' : 'Hidden');
        } catch (e) {
            toast.error(errorMessage(e));
            refetch();
        }
    };

    const remove = async (t: Testimonial) => {
        if (!(await confirm({ title: `Delete the review from ${t.name}?`, danger: true }))) return;
        try {
            await api.delete(`/admin/testimonials/${t._id}`);
            toast.success('Testimonial deleted');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    return (
        <>
            <PageHeader
                title='Testimonials'
                subtitle='Student reviews shown on the Home page.'
                actions={
                    <Button
                        size='dash'
                        variant='navy'
                        onClick={() => {
                            setErrors({});
                            setDraft(blank());
                        }}>
                        <Plus className='size-4' /> Add testimonial
                    </Button>
                }
            />
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton />
            ) : data?.length ? (
                <ul className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
                    {data.map((t) => (
                        <li
                            key={t._id}
                            className='flex flex-col gap-3 rounded-xl border border-dash-line bg-surface p-5 shadow-card'>
                            <div className='flex items-center gap-3'>
                                {t.avatarUrl ? (
                                    // eslint-disable-next-line @next/next/no-img-element -- avatar thumbnail
                                    <img
                                        src={assetUrl(t.avatarUrl)}
                                        alt=''
                                        className='size-11 rounded-full object-cover'
                                    />
                                ) : (
                                    <span
                                        className={`flex size-11 items-center justify-center rounded-full font-semibold text-white ${t.avatarTone === 'coral' ? 'bg-coral' : 'bg-navy'}`}>
                                        {(t.initial || t.name.charAt(0)).toUpperCase()}
                                    </span>
                                )}
                                <div className='min-w-0 flex-1'>
                                    <p className='truncate font-medium text-ink'>{t.name}</p>
                                    <p className='text-xs text-ink-muted'>{formatDate(t.reviewedAt)}</p>
                                </div>
                                <Stars value={t.rating ?? 5} />
                            </div>
                            <p className='line-clamp-4 flex-1 text-sm text-ink'>
                                {t.text || <span className='text-ink-muted'>(rating only)</span>}
                            </p>
                            <div className='flex items-center gap-2'>
                                <Badge tone={t.source === 'google' ? 'navy' : 'neutral'}>{t.source ?? 'manual'}</Badge>
                                <button
                                    type='button'
                                    onClick={() => void togglePublished(t)}
                                    aria-label={`${t.isPublished === false ? 'Publish' : 'Hide'} review from ${t.name}`}>
                                    <Badge tone={t.isPublished === false ? 'neutral' : 'success'}>
                                        {t.isPublished === false ? 'Hidden' : 'Published'}
                                    </Badge>
                                </button>
                                <span className='ml-auto flex'>
                                    <Button
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label={`Edit ${t.name}`}
                                        onClick={() => {
                                            setErrors({});
                                            setDraft(toDraft(t));
                                        }}>
                                        <Pencil className='size-4' />
                                    </Button>
                                    <Button
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label={`Delete ${t.name}`}
                                        className='hover:bg-crimson-soft hover:text-crimson'
                                        onClick={() => void remove(t)}>
                                        <Trash2 className='size-4' />
                                    </Button>
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon={Quote} title='No testimonials yet' />
            )}

            <Modal
                open={draft !== null}
                onClose={() => setDraft(null)}
                size='lg'
                title={draft?._id ? 'Edit testimonial' : 'New testimonial'}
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
                    <div className='grid gap-4 sm:grid-cols-2'>
                        <TextField
                            label='Name'
                            required
                            value={draft.name}
                            error={errors.name}
                            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                        />
                        <TextField
                            label='Review date'
                            type='date'
                            value={draft.reviewedAt}
                            error={errors.reviewedAt}
                            onChange={(e) => setDraft({ ...draft, reviewedAt: e.target.value })}
                        />
                        <SelectField
                            label='Rating'
                            value={draft.rating}
                            options={[5, 4, 3, 2, 1].map((n) => ({
                                value: String(n),
                                label: `${n} star${n === 1 ? '' : 's'}`
                            }))}
                            onChange={(e) => setDraft({ ...draft, rating: e.target.value })}
                        />
                        <SelectField
                            label='Source'
                            value={draft.source}
                            options={[
                                { value: 'manual', label: 'Manual' },
                                { value: 'google', label: 'Google' }
                            ]}
                            onChange={(e) => setDraft({ ...draft, source: e.target.value as Draft['source'] })}
                        />
                        <TextAreaField
                            label='Review text'
                            rows={5}
                            wrapperClassName='sm:col-span-2'
                            value={draft.text}
                            error={errors.text}
                            onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                        />
                        <div className='sm:col-span-2'>
                            <ImageField
                                label='Avatar'
                                value={draft.avatarUrl}
                                error={errors.avatarUrl}
                                onChange={(v) => setDraft({ ...draft, avatarUrl: v })}
                            />
                        </div>
                        <TextField
                            label='Source link'
                            value={draft.sourceUrl}
                            error={errors.sourceUrl}
                            placeholder='https://...'
                            onChange={(e) => setDraft({ ...draft, sourceUrl: e.target.value })}
                        />
                        <SelectField
                            label='Initial badge colour'
                            value={draft.avatarTone}
                            options={[
                                { value: 'navy', label: 'Navy' },
                                { value: 'coral', label: 'Coral' }
                            ]}
                            onChange={(e) => setDraft({ ...draft, avatarTone: e.target.value as Draft['avatarTone'] })}
                        />
                        <TextField
                            label='Display order'
                            type='number'
                            min={0}
                            value={draft.order}
                            onChange={(e) => setDraft({ ...draft, order: e.target.value })}
                        />
                        <div className='self-end'>
                            <SwitchField
                                label='Published'
                                checked={draft.isPublished}
                                onChange={(v) => setDraft({ ...draft, isPublished: v })}
                            />
                        </div>
                    </div>
                ) : null}
            </Modal>
        </>
    );
}

'use client';

import { useEffect, useMemo, useState } from 'react';

import { ArrowLeft, ArrowRight, GripVertical, Images, Play, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { api, assetUrl, errorMessage } from '@/lib/admin-api/client';
import type { GalleryItem } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { useConfirm } from '../confirm';
import { Drawer, Modal } from '../drawer';
import { SwitchField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { UploadZone } from '../media/upload-zone';
import { Badge, EmptyState, ErrorState, ListSkeleton, PageHeader, Spinner, Tabs } from '../ui';

const DEFAULT_ALBUMS = [
    { value: 'life-at-llc', label: 'Life at LLC' },
    { value: 'video-shorts', label: 'Video shorts' }
];

const youtubeId = (input: string): string => {
    const match = /(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{6,20})/.exec(input);
    return match?.[1] ?? (/^[\w-]{6,20}$/.test(input.trim()) ? input.trim() : '');
};

export default function GalleryScreen() {
    const confirm = useConfirm();
    const { data, loading, error, refetch } = useQuery<GalleryItem[]>('/admin/gallery');
    const [album, setAlbum] = useState('life-at-llc');
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [dragId, setDragId] = useState<string | null>(null);
    const [openId, setOpenId] = useState<string | null>(null);
    const [showUpload, setShowUpload] = useState(false);
    const [video, setVideo] = useState<{ url: string; poster: string; title: string } | null>(null);
    const [savedAt, setSavedAt] = useState<string>('');

    const albums = useMemo(() => {
        const extra = [...new Set((data ?? []).map((i) => i.album))].filter(
            (a) => !DEFAULT_ALBUMS.some((d) => d.value === a)
        );
        return [...DEFAULT_ALBUMS, ...extra.map((a) => ({ value: a, label: a }))];
    }, [data]);

    useEffect(() => {
        if (data) setItems(data.filter((i) => i.album === album).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    }, [data, album]);

    const open = items.find((i) => i._id === openId) ?? null;

    const persistOrder = async (next: GalleryItem[]) => {
        setItems(next);
        try {
            await api.patch('/admin/gallery/reorder', { ids: next.map((i) => i._id) });
            setSavedAt(new Date().toLocaleTimeString('en-GB'));
            toast.success('Order saved');
        } catch (e) {
            toast.error(errorMessage(e));
            refetch();
        }
    };

    const move = (from: number, to: number) => {
        if (to < 0 || to >= items.length) return;
        const next = [...items];
        const [moved] = next.splice(from, 1);
        if (moved) next.splice(to, 0, moved);
        void persistOrder(next);
    };

    const onDrop = (targetId: string) => {
        if (!dragId || dragId === targetId) return;
        move(
            items.findIndex((i) => i._id === dragId),
            items.findIndex((i) => i._id === targetId)
        );
        setDragId(null);
    };

    const remove = async (item: GalleryItem) => {
        if (
            !(await confirm({
                title: 'Remove this item from the gallery?',
                description: 'The uploaded file stays in the media library.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/gallery/${item._id}`);
            toast.success('Item removed');
            setOpenId(null);
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const addVideo = async () => {
        if (!video) return;
        const id = youtubeId(video.url);
        if (!id) {
            toast.error('Enter a valid YouTube link or video ID');
            return;
        }
        try {
            await api.post('/admin/gallery', {
                album,
                type: 'video',
                src: `https://www.youtube.com/shorts/${id}`,
                youtubeId: id,
                ...(video.poster ? { poster: video.poster } : {}),
                title: video.title || undefined,
                alt: video.title || 'YouTube short',
                isPublished: true
            });
            toast.success('Video added');
            setVideo(null);
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    return (
        <>
            <PageHeader
                title='Gallery'
                meta={savedAt ? <span className='text-xs font-normal text-success'>Order saved {savedAt}</span> : null}
                subtitle='Photos and video shorts shown on the Home page. Drag tiles (or use the arrows) to reorder; click a tile to edit it.'
                actions={
                    <>
                        {album === 'video-shorts' ? (
                            <Button
                                size='dash'
                                variant='outline'
                                onClick={() => setVideo({ url: '', poster: '', title: '' })}>
                                <Plus className='size-4' /> Add video
                            </Button>
                        ) : null}
                        <Button size='dash' variant='navy' onClick={() => setShowUpload((s) => !s)}>
                            <Plus className='size-4' /> Add images
                        </Button>
                    </>
                }
            />
            <Tabs
                value={album}
                onChange={setAlbum}
                items={albums.map((a) => ({ ...a, count: data?.filter((i) => i.album === a.value).length }))}
                className='mb-4'
            />
            {showUpload ? (
                <div className='mb-4'>
                    <UploadZone<GalleryItem>
                        endpoint='/admin/gallery/upload'
                        fields={{ album }}
                        accept='image/*'
                        onUploaded={refetch}
                    />
                </div>
            ) : null}

            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={4} />
            ) : items.length ? (
                <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6'>
                    {items.map((item, index) => (
                        <li
                            key={item._id}
                            draggable
                            onDragStart={() => setDragId(item._id)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => onDrop(item._id)}
                            onDragEnd={() => setDragId(null)}
                            className={cn(
                                'group overflow-hidden rounded-xl border border-dash-line bg-surface shadow-card',
                                dragId === item._id && 'opacity-40'
                            )}>
                            <button
                                type='button'
                                onClick={() => setOpenId(item._id)}
                                className='relative block w-full'
                                aria-label={`Edit ${item.alt || item.title || 'item'}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element -- gallery thumbnails */}
                                <img
                                    src={assetUrl(item.type === 'video' ? item.poster || '' : item.src)}
                                    alt={item.alt ?? ''}
                                    loading='lazy'
                                    className='aspect-square w-full bg-surface-soft object-cover'
                                />
                                {item.type === 'video' ? (
                                    <span className='absolute inset-0 flex items-center justify-center'>
                                        <Play className='size-9 rounded-full bg-navy/70 p-2 text-white' />
                                    </span>
                                ) : null}
                                {item.isPublished === false ? (
                                    <Badge className='absolute top-2 left-2'>Hidden</Badge>
                                ) : null}
                            </button>
                            <div className='flex items-center justify-between px-1.5 py-1'>
                                <span className='flex cursor-grab items-center text-ink-muted' aria-hidden='true'>
                                    <GripVertical className='size-4' />#{index + 1}
                                </span>
                                <span className='flex'>
                                    <button
                                        type='button'
                                        aria-label='Move earlier'
                                        disabled={index === 0}
                                        onClick={() => move(index, index - 1)}
                                        className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-navy-soft disabled:opacity-30'>
                                        <ArrowLeft className='size-4' />
                                    </button>
                                    <button
                                        type='button'
                                        aria-label='Move later'
                                        disabled={index === items.length - 1}
                                        onClick={() => move(index, index + 1)}
                                        className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-navy-soft disabled:opacity-30'>
                                        <ArrowRight className='size-4' />
                                    </button>
                                    <button
                                        type='button'
                                        aria-label='Delete'
                                        onClick={() => void remove(item)}
                                        className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-crimson-soft hover:text-crimson'>
                                        <Trash2 className='size-4' />
                                    </button>
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon={Images} title='This album is empty' description='Add images to get started.' />
            )}

            <ItemDrawer item={open} onClose={() => setOpenId(null)} onSaved={refetch} onDelete={remove} />

            <Modal
                open={video !== null}
                onClose={() => setVideo(null)}
                title='Add a YouTube short'
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setVideo(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' onClick={() => void addVideo()}>
                            Add
                        </Button>
                    </>
                }>
                {video ? (
                    <div className='flex flex-col gap-4'>
                        <TextField
                            label='YouTube link or video ID'
                            value={video.url}
                            onChange={(e) => setVideo({ ...video, url: e.target.value })}
                        />
                        <TextField
                            label='Title'
                            value={video.title}
                            onChange={(e) => setVideo({ ...video, title: e.target.value })}
                        />
                        <ImageField
                            label='Poster image'
                            value={video.poster}
                            onChange={(v) => setVideo({ ...video, poster: v })}
                        />
                    </div>
                ) : null}
            </Modal>
        </>
    );
}

function ItemDrawer({
    item,
    onClose,
    onSaved,
    onDelete
}: Readonly<{
    item: GalleryItem | null;
    onClose: () => void;
    onSaved: () => void;
    onDelete: (item: GalleryItem) => void;
}>) {
    const [draft, setDraft] = useState({ alt: '', caption: '', title: '', poster: '', isPublished: true });
    const [saving, setSaving] = useState(false);
    useEffect(() => {
        if (item)
            setDraft({
                alt: item.alt ?? '',
                caption: item.caption ?? '',
                title: item.title ?? '',
                poster: item.poster ?? '',
                isPublished: item.isPublished !== false
            });
    }, [item]);

    const save = async () => {
        if (!item) return;
        setSaving(true);
        try {
            await api.patch(`/admin/gallery/${item._id}`, {
                alt: draft.alt,
                caption: draft.caption,
                title: draft.title,
                isPublished: draft.isPublished,
                ...(item.type === 'video' && draft.poster ? { poster: draft.poster } : {})
            });
            toast.success('Saved');
            onSaved();
            onClose();
        } catch (e) {
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    return (
        <Drawer
            open={item !== null}
            onClose={onClose}
            title={item?.type === 'video' ? 'Edit video' : 'Edit photo'}
            footer={
                item ? (
                    <>
                        <Button size='dash' variant='dangerSoft' className='mr-auto' onClick={() => onDelete(item)}>
                            <Trash2 className='size-4' /> Remove
                        </Button>
                        <Button size='dash' variant='outline' onClick={onClose}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : null}
                            Save
                        </Button>
                    </>
                ) : null
            }>
            {item ? (
                <div className='flex flex-col gap-4'>
                    {item.type === 'video' ? null : (
                        // eslint-disable-next-line @next/next/no-img-element -- preview
                        <img
                            src={assetUrl(item.src)}
                            alt={draft.alt}
                            className='max-h-64 w-full rounded-xl bg-surface-soft object-contain'
                        />
                    )}
                    <TextField
                        label='Alt text'
                        value={draft.alt}
                        hint='Describe the image for screen readers.'
                        onChange={(e) => setDraft({ ...draft, alt: e.target.value })}
                    />
                    <TextField
                        label='Title'
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                    <TextAreaField
                        label='Caption'
                        rows={2}
                        value={draft.caption}
                        onChange={(e) => setDraft({ ...draft, caption: e.target.value })}
                    />
                    {item.type === 'video' ? (
                        <ImageField
                            label='Poster image'
                            value={draft.poster}
                            onChange={(v) => setDraft({ ...draft, poster: v })}
                        />
                    ) : null}
                    <SwitchField
                        label='Visible on the website'
                        checked={draft.isPublished}
                        onChange={(v) => setDraft({ ...draft, isPublished: v })}
                    />
                </div>
            ) : null}
        </Drawer>
    );
}

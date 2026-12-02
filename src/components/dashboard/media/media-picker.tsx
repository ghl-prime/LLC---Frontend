'use client';

import { useState } from 'react';

import { Check, ImageIcon, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { assetUrl } from '@/lib/admin-api/client';
import type { ImageAsset, MediaFile, MediaFolder } from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { Modal } from '../drawer';
import { Field, TextField } from '../fields';
import { EmptyState, ErrorState, FilterSelect, Pagination, SearchInput, Skeleton } from '../ui';
import { UploadZone } from './upload-zone';

/** Modal media library: search, filter by folder, upload, and pick one image. */
export function MediaPicker({
    open,
    onClose,
    onSelect
}: Readonly<{ open: boolean; onClose: () => void; onSelect: (file: MediaFile) => void }>) {
    const [search, setSearch] = useState('');
    const [folder, setFolder] = useState('');
    const [page, setPage] = useState(1);
    const [showUpload, setShowUpload] = useState(false);
    const debounced = useDebounced(search);
    const { data, meta, loading, error, refetch } = useQuery<MediaFile[]>(open ? '/admin/media' : null, {
        search: debounced,
        folder,
        type: 'image',
        page,
        limit: 18
    });
    const folders = (meta?.folders as MediaFolder[] | undefined) ?? [];

    return (
        <Modal
            open={open}
            onClose={onClose}
            size='xl'
            title='Choose an image'
            description='Pick from the media library or upload a new file.'>
            <div className='mb-3 flex flex-wrap items-center gap-2'>
                <SearchInput
                    value={search}
                    onChange={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    placeholder='Search images...'
                />
                <FilterSelect
                    label='Folder'
                    value={folder}
                    onChange={(value) => {
                        setFolder(value);
                        setPage(1);
                    }}
                    options={[
                        { value: '', label: 'All folders' },
                        { value: '__none__', label: 'Uncategorised' },
                        ...folders.map((f) => ({ value: f.path, label: f.path }))
                    ]}
                />
                <Button size='dash' variant='outline' onClick={() => setShowUpload((s) => !s)} className='ml-auto'>
                    {showUpload ? 'Hide upload' : 'Upload new'}
                </Button>
            </div>
            {showUpload ? (
                <div className='mb-4'>
                    <UploadZone
                        accept='image/*'
                        compact
                        fields={{ folder: folder && folder !== '__none__' ? folder : undefined }}
                        onUploaded={() => {
                            setPage(1);
                            refetch();
                        }}
                    />
                </div>
            ) : null}
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6'>
                    {Array.from({ length: 12 }, (_, i) => (
                        <Skeleton key={i} className='aspect-square w-full' />
                    ))}
                </div>
            ) : data && data.length ? (
                <>
                    <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6'>
                        {data.map((file) => (
                            <li key={file._id}>
                                <button
                                    type='button'
                                    onClick={() => {
                                        onSelect(file);
                                        onClose();
                                    }}
                                    className='group block w-full overflow-hidden rounded-lg border border-dash-line bg-surface-soft text-left hover:border-navy'>
                                    {/* eslint-disable-next-line @next/next/no-img-element -- library files come from the API origin */}
                                    <img
                                        src={assetUrl(file.url)}
                                        alt={file.alt || file.originalName || file.filename}
                                        loading='lazy'
                                        className='aspect-square w-full object-cover'
                                    />
                                    <span className='block truncate px-2 py-1 text-xs text-ink-muted group-hover:text-navy'>
                                        {file.originalName || file.filename}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <Pagination
                        page={meta?.page ?? 1}
                        totalPages={meta?.totalPages ?? 1}
                        total={meta?.total ?? 0}
                        limit={18}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState title='No images found' description='Upload an image to get started.' icon={ImageIcon} />
            )}
        </Modal>
    );
}

/**
 * Image reference field: preview, "Choose from library", manual URL (seeded content uses /images/... paths) and alt.
 * `value` is a src string; pass `alt`/`onAltChange` to edit alt text too.
 */
export function ImageField({
    label,
    value,
    alt,
    onChange,
    onAltChange,
    hint,
    error
}: Readonly<{
    label: string;
    value: string;
    alt?: string;
    onChange: (src: string) => void;
    onAltChange?: (alt: string) => void;
    hint?: string;
    error?: string;
}>) {
    const [open, setOpen] = useState(false);
    return (
        <Field label={label} hint={hint} error={error}>
            <div className='flex flex-col gap-3 rounded-lg border border-dash-line p-3 sm:flex-row'>
                <div
                    className={cn(
                        'relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-soft sm:w-44'
                    )}>
                    {value ? (
                        // eslint-disable-next-line @next/next/no-img-element -- preview of an arbitrary URL
                        <img src={assetUrl(value)} alt={alt ?? ''} className='size-full object-cover' />
                    ) : (
                        <ImageIcon className='size-8 text-ink-muted/60' aria-hidden='true' />
                    )}
                </div>
                <div className='flex min-w-0 flex-1 flex-col gap-2'>
                    <div className='flex flex-wrap gap-2'>
                        <Button size='dash' variant='outline' onClick={() => setOpen(true)}>
                            Choose from library
                        </Button>
                        {value ? (
                            <Button size='dash' variant='ghost' onClick={() => onChange('')}>
                                <X className='size-4' aria-hidden='true' />
                                Remove
                            </Button>
                        ) : null}
                    </div>
                    <TextField
                        aria-label={`${label} URL`}
                        placeholder='/uploads/... or https://...'
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                    />
                    {onAltChange ? (
                        <TextField
                            aria-label={`${label} alt text`}
                            placeholder='Alt text (describe the image)'
                            value={alt ?? ''}
                            onChange={(event) => onAltChange(event.target.value)}
                        />
                    ) : null}
                </div>
            </div>
            <MediaPicker
                open={open}
                onClose={() => setOpen(false)}
                onSelect={(file) => {
                    onChange(file.url);
                    if (onAltChange && !alt && file.alt) onAltChange(file.alt);
                }}
            />
        </Field>
    );
}

export const toAsset = (src: string, alt: string): ImageAsset | undefined => (src ? { src, alt } : undefined);

export function SelectedBadge() {
    return (
        <span className='flex size-5 items-center justify-center rounded-full bg-navy text-white'>
            <Check className='size-3' aria-hidden='true' />
        </span>
    );
}

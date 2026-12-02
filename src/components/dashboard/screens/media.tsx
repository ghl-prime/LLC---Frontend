'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import { Copy, FileText, Folder, FolderPlus, ImageIcon, LayoutGrid, List, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { api, assetUrl, errorMessage } from '@/lib/admin-api/client';
import type { MediaFile, MediaFolder, MediaReference } from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import { Drawer, Modal } from '../drawer';
import { TextField } from '../fields';
import { UploadZone } from '../media/upload-zone';
import {
    Badge,
    EmptyState,
    ErrorState,
    FilterSelect,
    PageHeader,
    Pagination,
    SearchInput,
    Skeleton,
    Spinner,
    StatCard,
    Toolbar,
    formatBytes,
    formatDate
} from '../ui';

const LIMIT = 24;
const isImage = (f: MediaFile) => f.mimetype.startsWith('image/');

function Thumb({ file, className }: Readonly<{ file: MediaFile; className?: string }>) {
    return isImage(file) ? (
        // eslint-disable-next-line @next/next/no-img-element -- library files come from the API origin
        <img
            src={assetUrl(file.url)}
            alt={file.alt || file.originalName || ''}
            loading='lazy'
            className={cn('object-cover', className)}
        />
    ) : (
        <span className={cn('flex items-center justify-center bg-surface-soft', className)}>
            <FileText className='size-8 text-ink-muted' aria-hidden='true' />
        </span>
    );
}

function FileDrawer({
    file,
    folders,
    onClose,
    onChanged
}: Readonly<{ file: MediaFile | null; folders: MediaFolder[]; onClose: () => void; onChanged: () => void }>) {
    const confirm = useConfirm();
    const [alt, setAlt] = useState('');
    const [folder, setFolder] = useState('');
    const [saving, setSaving] = useState(false);
    const usage = useQuery<{ total: number; references: MediaReference[] }>(
        file ? `/admin/media/${file._id}/usage` : null
    );

    useEffect(() => {
        if (file) {
            setAlt(file.alt ?? '');
            setFolder(file.folder ?? '');
        }
    }, [file]);

    if (!file)
        return (
            <Drawer open={false} onClose={onClose} title=''>
                {null}
            </Drawer>
        );

    const save = async () => {
        setSaving(true);
        try {
            await api.patch(`/admin/media/${file._id}`, { alt, folder });
            toast.success('File updated');
            onChanged();
        } catch (e) {
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(assetUrl(file.url));
            toast.success('URL copied');
        } catch {
            toast.error('Could not copy. Select the URL and copy it manually.');
        }
    };

    const remove = async () => {
        const used = usage.data?.total ?? 0;
        const ok = await confirm({
            title: `Delete "${file.originalName || file.filename}"?`,
            description:
                used > 0
                    ? `Warning: this file is used in ${used} place${used === 1 ? '' : 's'}. Deleting it leaves broken images there.`
                    : 'This cannot be undone.',
            danger: true
        });
        if (!ok) return;
        try {
            await api.delete(`/admin/media/${file._id}`);
            toast.success('File deleted');
            onClose();
            onChanged();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    return (
        <Drawer
            open
            onClose={onClose}
            title={file.originalName || file.filename}
            description={`${file.mimetype} · ${formatBytes(file.size)}${file.width ? ` · ${file.width}x${file.height}` : ''}`}
            footer={
                <>
                    <Button size='dash' variant='dangerSoft' className='mr-auto' onClick={() => void remove()}>
                        <Trash2 className='size-4' /> Delete
                    </Button>
                    <Button size='dash' variant='outline' onClick={onClose}>
                        Close
                    </Button>
                    <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                        {saving ? <Spinner className='size-4 text-white' /> : null}
                        Save
                    </Button>
                </>
            }>
            <div className='flex flex-col gap-4'>
                <div className='overflow-hidden rounded-xl bg-surface-soft'>
                    <Thumb file={file} className='max-h-72 w-full object-contain' />
                </div>
                <div>
                    <p className='mb-1 text-sm font-medium text-ink'>File URL</p>
                    <div className='flex gap-2'>
                        <input
                            readOnly
                            value={assetUrl(file.url)}
                            aria-label='File URL'
                            className='h-10 w-full min-w-0 rounded-control border border-line bg-dash-bg px-3 text-xs'
                            onFocus={(e) => e.target.select()}
                        />
                        <Button size='dash' variant='outline' className='h-10' onClick={() => void copy()}>
                            <Copy className='size-4' /> Copy
                        </Button>
                    </div>
                </div>
                <TextField
                    label='Alt text'
                    value={alt}
                    hint='Describe the image for screen readers and SEO.'
                    onChange={(e) => setAlt(e.target.value)}
                />
                <div className='flex flex-col gap-1.5'>
                    <label htmlFor='media-folder' className='text-sm font-medium text-ink'>
                        Folder
                    </label>
                    <input
                        id='media-folder'
                        list='media-folders'
                        value={folder}
                        placeholder='No folder'
                        onChange={(e) => setFolder(e.target.value)}
                        className='h-10 rounded-control border border-line px-3 text-sm focus:border-navy focus:outline-none'
                    />
                    <datalist id='media-folders'>
                        {folders.map((f) => (
                            <option key={f.path} value={f.path} />
                        ))}
                    </datalist>
                    <p className='text-xs text-ink-muted'>Type a new path (e.g. blog/2026) to create a folder.</p>
                </div>
                <div>
                    <p className='mb-1 text-sm font-medium text-ink'>Used in</p>
                    {usage.loading ? (
                        <Spinner />
                    ) : usage.data?.total ? (
                        <ul className='flex flex-col gap-1'>
                            {usage.data.references.map((r) => (
                                <li
                                    key={`${r.type}-${r.id}-${r.field}`}
                                    className='flex items-center justify-between gap-2 rounded-lg border border-dash-line px-3 py-2 text-sm'>
                                    <Link href={r.path} className='min-w-0 truncate text-link hover:underline'>
                                        {r.title}
                                    </Link>
                                    <Badge>
                                        {r.type} · {r.field}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className='text-sm text-ink-muted'>Not used anywhere yet.</p>
                    )}
                </div>
                <p className='text-xs text-ink-muted'>Uploaded {formatDate(file.createdAt, true)}</p>
            </div>
        </Drawer>
    );
}

export default function MediaScreen() {
    const { can } = useAuth();
    const confirm = useConfirm();
    const [view, setView] = useState<'grid' | 'list'>('grid');
    const [search, setSearch] = useState('');
    const [folder, setFolder] = useState('');
    const [type, setType] = useState('');
    const [page, setPage] = useState(1);
    const [showUpload, setShowUpload] = useState(false);
    const [openId, setOpenId] = useState<string | null>(null);
    const [newFolder, setNewFolder] = useState<string | null>(null);
    const debounced = useDebounced(search);
    const { data, meta, loading, error, refetch } = useQuery<MediaFile[]>('/admin/media', {
        search: debounced,
        folder,
        type,
        page,
        limit: LIMIT
    });
    const folders = (meta?.folders as MediaFolder[] | undefined) ?? [];
    const open = data?.find((f) => f._id === openId) ?? null;

    const createFolder = async () => {
        if (!newFolder?.trim()) return;
        try {
            await api.post('/admin/media/folders', { path: newFolder });
            toast.success('Folder created');
            setNewFolder(null);
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const deleteFolder = async () => {
        if (!folder || folder === '__none__') return;
        const ok = await confirm({
            title: `Delete folder "${folder}"?`,
            description: 'Files inside move to the library root. Sub-folders are deleted.',
            danger: true
        });
        if (!ok) return;
        try {
            await api.delete('/admin/media/folders', { path: folder, deleteFiles: false });
            toast.success('Folder deleted');
            setFolder('');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const columns: Column<MediaFile>[] = [
        {
            key: 'name',
            header: 'File',
            cell: (f) => (
                <div className='flex items-center gap-3'>
                    <Thumb file={f} className='size-10 shrink-0 rounded-md' />
                    <span className='min-w-0'>
                        <button
                            type='button'
                            onClick={() => setOpenId(f._id)}
                            className='block max-w-[16rem] truncate text-left font-medium hover:text-navy'>
                            {f.originalName || f.filename}
                        </button>
                        <span className='block truncate text-xs text-ink-muted'>{f.alt || 'No alt text'}</span>
                    </span>
                </div>
            )
        },
        { key: 'folder', header: 'Folder', cell: (f) => f.folder || '-' },
        { key: 'size', header: 'Size', cell: (f) => formatBytes(f.size) },
        { key: 'date', header: 'Uploaded', hideOnMobile: true, cell: (f) => formatDate(f.createdAt) }
    ];

    return (
        <>
            <PageHeader
                title='Media Library'
                subtitle='Images and documents used across the website. Images are compressed and converted to WebP on upload.'
                actions={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setNewFolder('')}>
                            <FolderPlus className='size-4' /> New folder
                        </Button>
                        <Button size='dash' variant='navy' onClick={() => setShowUpload((s) => !s)}>
                            <Upload className='size-4' /> Upload files
                        </Button>
                    </>
                }
            />
            <div className='mb-5 grid gap-4 sm:grid-cols-3'>
                <StatCard
                    label='Files'
                    value={meta ? ((meta.total as number) ?? 0) : '...'}
                    hint={folder || type || search ? 'matching the filters' : 'in the library'}
                />
                <StatCard
                    label='Storage used'
                    tone='coral'
                    value={meta ? formatBytes((meta.totalBytes as number) ?? 0) : '...'}
                />
                <StatCard label='Page' tone='success' value={meta ? `${meta.page} / ${meta.totalPages}` : '...'} />
            </div>

            {showUpload ? (
                <div className='mb-5'>
                    <UploadZone<MediaFile>
                        fields={{ folder: folder && folder !== '__none__' ? folder : undefined }}
                        onUploaded={() => {
                            setPage(1);
                            refetch();
                        }}
                    />
                </div>
            ) : null}

            <div className='mb-3 flex flex-wrap gap-2'>
                {[{ path: '', name: 'All files' }, { path: '__none__', name: 'Uncategorised' }, ...folders].map((f) => (
                    <button
                        key={f.path || 'all'}
                        type='button'
                        onClick={() => {
                            setFolder(f.path);
                            setPage(1);
                        }}
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors',
                            folder === f.path
                                ? 'border-navy bg-navy text-white'
                                : 'border-dash-line bg-surface text-ink hover:bg-navy-soft'
                        )}>
                        {f.path && f.path !== '__none__' ? <Folder className='size-3.5' aria-hidden='true' /> : null}
                        {f.path.includes('/') ? f.path : f.name}
                        {'count' in f ? <span className='text-xs opacity-70'>{(f as MediaFolder).count}</span> : null}
                    </button>
                ))}
                {folder && folder !== '__none__' && can('admin') ? (
                    <button
                        type='button'
                        onClick={() => void deleteFolder()}
                        className='inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm text-crimson hover:bg-crimson-soft'>
                        <Trash2 className='size-3.5' /> Delete folder
                    </button>
                ) : null}
            </div>

            <Toolbar>
                <SearchInput
                    value={search}
                    onChange={(v) => {
                        setSearch(v);
                        setPage(1);
                    }}
                    placeholder='Search by name or alt text...'
                />
                <FilterSelect
                    label='File type'
                    value={type}
                    onChange={(v) => {
                        setType(v);
                        setPage(1);
                    }}
                    options={[
                        { value: '', label: 'All types' },
                        { value: 'image', label: 'Images' },
                        { value: 'application', label: 'Documents' }
                    ]}
                />
                <div className='ml-auto flex rounded-lg border border-dash-line bg-surface p-0.5'>
                    {(
                        [
                            ['grid', LayoutGrid, 'Grid view'],
                            ['list', List, 'List view']
                        ] as const
                    ).map(([v, Icon, label]) => (
                        <button
                            key={v}
                            type='button'
                            aria-label={label}
                            aria-pressed={view === v}
                            onClick={() => setView(v)}
                            className={cn(
                                'flex size-8 items-center justify-center rounded-md',
                                view === v ? 'bg-navy text-white' : 'text-ink-muted hover:bg-navy-soft'
                            )}>
                            <Icon className='size-4' />
                        </button>
                    ))}
                </div>
            </Toolbar>

            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <div className='grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6'>
                    {Array.from({ length: 12 }, (_, i) => (
                        <Skeleton key={i} className='aspect-square w-full' />
                    ))}
                </div>
            ) : data?.length ? (
                <>
                    {view === 'grid' ? (
                        <ul className='grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6'>
                            {data.map((f) => (
                                <li key={f._id}>
                                    <button
                                        type='button'
                                        onClick={() => setOpenId(f._id)}
                                        className='group block w-full overflow-hidden rounded-xl border border-dash-line bg-surface text-left shadow-card hover:border-navy'>
                                        <Thumb file={f} className='aspect-square w-full' />
                                        <span className='block truncate px-2.5 pt-1.5 text-sm text-ink group-hover:text-navy'>
                                            {f.originalName || f.filename}
                                        </span>
                                        <span className='block px-2.5 pb-1.5 text-xs text-ink-muted'>
                                            {formatBytes(f.size)}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <DataTable
                            columns={columns}
                            rows={data}
                            rowKey={(f) => f._id}
                            onRowClick={(f) => setOpenId(f._id)}
                        />
                    )}
                    <Pagination
                        page={meta?.page ?? 1}
                        totalPages={meta?.totalPages ?? 1}
                        total={meta?.total ?? 0}
                        limit={LIMIT}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState icon={ImageIcon} title='No files found' description='Upload files or change the filters.' />
            )}

            <FileDrawer file={open} folders={folders} onClose={() => setOpenId(null)} onChanged={refetch} />

            <Modal
                open={newFolder !== null}
                onClose={() => setNewFolder(null)}
                title='New folder'
                description='Use "/" for sub-folders, e.g. blog/2026.'
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setNewFolder(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' onClick={() => void createFolder()}>
                            Create
                        </Button>
                    </>
                }>
                <TextField
                    label='Folder name'
                    value={newFolder ?? ''}
                    autoFocus
                    onChange={(e) => setNewFolder(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && void createFolder()}
                />
            </Modal>
        </>
    );
}

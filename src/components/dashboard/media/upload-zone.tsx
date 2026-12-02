'use client';

import { type DragEvent, useRef, useState } from 'react';

import { CheckCircle2, UploadCloud, XCircle } from 'lucide-react';

import { errorMessage, upload } from '@/lib/admin-api/client';
import { cn } from '@/lib/utils';

interface Item {
    id: number;
    name: string;
    progress: number;
    state: 'queued' | 'uploading' | 'done' | 'error';
    error?: string;
}

const MAX_MB = 10;
let counter = 0;

/**
 * Drag-and-drop / click-to-browse multi-file uploader with per-file progress. One request per file (3 at a time),
 * so a failed file does not lose the others. `endpoint` is /admin/media or /admin/gallery/upload.
 */
export function UploadZone<T>({
    endpoint = '/admin/media',
    fields,
    accept = 'image/*,application/pdf',
    onUploaded,
    compact,
    label = 'Drop files here, or click to browse'
}: Readonly<{
    endpoint?: string;
    /** Extra multipart fields (folder, alt, album ...). */
    fields?: Record<string, string | undefined>;
    accept?: string;
    onUploaded?: (files: T[]) => void;
    compact?: boolean;
    label?: string;
}>) {
    const [items, setItems] = useState<Item[]>([]);
    const [over, setOver] = useState(false);
    const input = useRef<HTMLInputElement>(null);

    const patch = (id: number, change: Partial<Item>) =>
        setItems((list) => list.map((item) => (item.id === id ? { ...item, ...change } : item)));

    const start = async (files: File[]) => {
        const queued = files.map((file) => ({
            file,
            item: { id: ++counter, name: file.name, progress: 0, state: 'queued' } as Item
        }));
        const tooBig = queued.filter(({ file }) => file.size > MAX_MB * 1024 * 1024);
        setItems((list) => [
            ...queued.map(({ item, file }) =>
                file.size > MAX_MB * 1024 * 1024
                    ? { ...item, state: 'error' as const, error: `Larger than ${MAX_MB} MB` }
                    : item
            ),
            ...list
        ]);
        const todo = queued.filter((q) => !tooBig.includes(q));
        const results: T[] = [];
        let next = 0;
        const worker = async () => {
            while (next < todo.length) {
                const current = todo[next++];
                if (!current) break;
                patch(current.item.id, { state: 'uploading' });
                const form = new FormData();
                for (const [key, value] of Object.entries(fields ?? {})) if (value) form.append(key, value);
                form.append('files', current.file);
                try {
                    const response = await upload<T[]>(endpoint, form, {
                        onProgress: (fraction) => patch(current.item.id, { progress: fraction })
                    });
                    results.push(...response.data);
                    patch(current.item.id, { state: 'done', progress: 1 });
                } catch (error) {
                    patch(current.item.id, { state: 'error', error: errorMessage(error) });
                }
            }
        };
        await Promise.all([worker(), worker(), worker()]);
        if (results.length) onUploaded?.(results);
    };

    const pick = (list: FileList | null) => {
        if (list?.length) void start(Array.from(list));
        if (input.current) input.current.value = '';
    };
    const onDrop = (event: DragEvent) => {
        event.preventDefault();
        setOver(false);
        pick(event.dataTransfer.files);
    };

    return (
        <div>
            <div
                onDragOver={(event) => {
                    event.preventDefault();
                    setOver(true);
                }}
                onDragLeave={() => setOver(false)}
                onDrop={onDrop}
                className={cn(
                    'flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed text-center transition-colors',
                    compact ? 'px-4 py-5' : 'px-4 py-9',
                    over ? 'border-navy bg-navy-soft' : 'border-dash-line bg-surface hover:border-navy/50'
                )}>
                <UploadCloud className='size-7 text-navy' aria-hidden='true' />
                <button
                    type='button'
                    onClick={() => input.current?.click()}
                    className='type-small font-medium text-ink hover:text-navy'>
                    {label}
                </button>
                <p className='text-xs text-ink-muted'>
                    Up to {MAX_MB} MB each. Images are compressed and converted to WebP.
                </p>
                <input
                    ref={input}
                    type='file'
                    multiple
                    accept={accept}
                    className='sr-only'
                    aria-label='Choose files to upload'
                    onChange={(event) => pick(event.target.files)}
                />
            </div>
            {items.length ? (
                <ul className='mt-3 flex flex-col gap-2' aria-live='polite'>
                    {items.slice(0, 8).map((item) => (
                        <li key={item.id} className='rounded-lg border border-dash-line bg-surface px-3 py-2'>
                            <div className='flex items-center gap-2 text-sm'>
                                {item.state === 'done' ? (
                                    <CheckCircle2 className='size-4 shrink-0 text-success' aria-hidden='true' />
                                ) : item.state === 'error' ? (
                                    <XCircle className='size-4 shrink-0 text-crimson' aria-hidden='true' />
                                ) : null}
                                <span className='min-w-0 flex-1 truncate text-ink'>{item.name}</span>
                                <span className='shrink-0 text-xs text-ink-muted'>
                                    {item.state === 'error'
                                        ? item.error
                                        : item.state === 'done'
                                          ? 'Uploaded'
                                          : item.state === 'queued'
                                            ? 'Waiting'
                                            : `${Math.round(item.progress * 100)}%`}
                                </span>
                            </div>
                            {item.state === 'uploading' || item.state === 'queued' ? (
                                <div className='mt-1.5 h-1.5 overflow-hidden rounded-full bg-track'>
                                    <div
                                        className='h-full bg-navy transition-all'
                                        style={{ width: `${item.progress * 100}%` }}
                                    />
                                </div>
                            ) : null}
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}

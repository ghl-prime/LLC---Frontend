'use client';

import { useCallback, useEffect, useState } from 'react';

import Image from 'next/image';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

import type { GalleryPhoto } from '@/content/gallery';
import { cn } from '@/lib/utils';

interface GalleryGridProps {
    photos: ReadonlyArray<GalleryPhoto>;
    filters: ReadonlyArray<{ value: string; label: string }>;
}

/** Tiles that span two rows, by position in the filtered list, so every filter still forms a bento. */
const TALL = new Set([0, 6, 11]);

/** Filterable bento grid; clicking a photo opens it full size with previous / next (buttons, arrow keys). */
export function GalleryGrid({ photos, filters }: GalleryGridProps) {
    const [filter, setFilter] = useState('all');
    const [index, setIndex] = useState<number | null>(null);

    const shown = filter === 'all' ? photos : photos.filter((photo) => photo.category === filter);
    const count = (value: string) =>
        value === 'all' ? photos.length : photos.filter((p) => p.category === value).length;
    const current = index === null ? null : shown[index];

    const step = useCallback(
        (delta: number) =>
            setIndex((value) => (value === null ? value : (value + delta + shown.length) % shown.length)),
        [shown.length]
    );

    // Hero tiles link to `#photos-<set>`: pick that filter and scroll to the grid.
    useEffect(() => {
        const onHash = () => {
            const value = window.location.hash.replace('#photos-', '');
            if (!window.location.hash.startsWith('#photos-') || !filters.some((item) => item.value === value)) return;
            setFilter(value);
            document.getElementById('photos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, [filters]);

    useEffect(() => {
        if (index === null) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'ArrowLeft') step(-1);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [index, step]);

    return (
        <div>
            <div role='group' aria-label='Filter photos' className='flex flex-wrap gap-2'>
                {filters.map((item) => {
                    const selected = filter === item.value;
                    return (
                        <button
                            key={item.value}
                            type='button'
                            aria-pressed={selected}
                            onClick={() => setFilter(item.value)}
                            className={cn(
                                'inline-flex h-10 items-center gap-2 rounded-[5px] border px-4 text-sm font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none',
                                selected
                                    ? 'border-navy bg-navy text-white'
                                    : 'border-line bg-surface text-navy hover:border-navy/40 hover:bg-surface-soft'
                            )}>
                            {item.label}
                            <span className={cn('text-xs tabular-nums', selected ? 'text-white/70' : 'text-ink-muted')}>
                                {count(item.value)}
                            </span>
                        </button>
                    );
                })}
            </div>

            <ul
                key={filter}
                className='mt-8 grid grid-flow-dense auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-3 lg:grid-cols-4 lg:gap-4'>
                {shown.map((photo, position) => (
                    <li
                        key={photo.src}
                        style={{ animationDelay: `${Math.min(position, 10) * 45}ms` }}
                        className={cn('animate-rise-in', TALL.has(position) && 'row-span-2')}>
                        <button
                            type='button'
                            onClick={() => setIndex(position)}
                            aria-label={`Open photo: ${photo.caption}`}
                            className='group relative block size-full overflow-hidden rounded-[5px] bg-surface-soft focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none'>
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes='(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw'
                                className='object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-[1.05]'
                            />
                            <span className='absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100' />
                            <span className='absolute right-3 bottom-3 left-3 flex translate-y-2 items-center justify-between gap-2 text-left text-sm font-semibold text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
                                {photo.caption}
                                <Expand className='size-4 shrink-0' aria-hidden='true' />
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            <DialogPrimitive.Root open={current !== null} onOpenChange={(open) => !open && setIndex(null)}>
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                    <DialogPrimitive.Content className='fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95'>
                        {current ? (
                            <>
                                <DialogPrimitive.Title className='sr-only'>{current.caption}</DialogPrimitive.Title>
                                <DialogPrimitive.Description className='sr-only'>
                                    {current.alt}
                                </DialogPrimitive.Description>
                                <div className='relative aspect-[3/4] h-[min(78vh,760px)] max-w-full overflow-hidden rounded-[5px] bg-black'>
                                    <Image
                                        key={current.src}
                                        src={current.src}
                                        alt={current.alt}
                                        fill
                                        sizes='600px'
                                        className='animate-in object-contain fade-in-0'
                                    />
                                </div>
                                <p className='flex items-center gap-3 text-sm text-white'>
                                    <span className='font-semibold'>{current.caption}</span>
                                    <span className='text-white/60 tabular-nums'>
                                        {(index ?? 0) + 1} of {shown.length}
                                    </span>
                                </p>
                                <button
                                    type='button'
                                    onClick={() => step(-1)}
                                    aria-label='Previous photo'
                                    className='absolute top-1/2 left-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-coral sm:left-8'>
                                    <ChevronLeft className='size-6' aria-hidden='true' />
                                </button>
                                <button
                                    type='button'
                                    onClick={() => step(1)}
                                    aria-label='Next photo'
                                    className='absolute top-1/2 right-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-coral sm:right-8'>
                                    <ChevronRight className='size-6' aria-hidden='true' />
                                </button>
                                <DialogPrimitive.Close
                                    aria-label='Close'
                                    className='absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-coral sm:top-6 sm:right-8'>
                                    <X className='size-5' aria-hidden='true' />
                                </DialogPrimitive.Close>
                            </>
                        ) : null}
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </div>
    );
}

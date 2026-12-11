'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, type PanInfo, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, X, ZoomIn } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types';

/** Bento slots on large screens (4 columns × 3 rows): tall, small, small, tall, small, small, then a row of four (last one shows "+N"). */
const SLOTS = [
    'col-span-1 row-span-2 lg:col-start-1 lg:row-start-1',
    'lg:col-start-2 lg:row-start-1',
    'lg:col-start-2 lg:row-start-2',
    'row-span-2 lg:col-start-3 lg:row-start-1',
    'lg:col-start-4 lg:row-start-1',
    'lg:col-start-4 lg:row-start-2',
    'lg:col-start-1 lg:row-start-3',
    'lg:col-start-2 lg:row-start-3',
    'lg:col-start-3 lg:row-start-3',
    'lg:col-start-4 lg:row-start-3'
] as const;

const SWIPE_PX = 60;

/** Full-screen photo viewer. `fit='contain'` shows each photo whole (any aspect ratio) instead of a 3:4 crop. */
export function Lightbox({
    photos,
    index,
    onIndex,
    onClose,
    fit = 'cover'
}: {
    fit?: 'cover' | 'contain';
    photos: ReadonlyArray<ImageAsset>;
    index: number | null;
    onIndex: (index: number) => void;
    onClose: () => void;
}) {
    const [direction, setDirection] = useState(1);
    const stripRef = useRef<HTMLDivElement>(null);
    const open = index !== null;
    const current = index ?? 0;
    const photo = photos[current];

    const go = useCallback(
        (step: number) => {
            setDirection(step);
            onIndex((current + step + photos.length) % photos.length);
        },
        [current, onIndex, photos.length]
    );

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'ArrowRight') go(1);
            if (event.key === 'ArrowLeft') go(-1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, go]);

    // Keep the active thumbnail in view.
    useEffect(() => {
        stripRef.current
            ?.querySelector<HTMLElement>(`[data-index='${current}']`)
            ?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, [current, open]);

    const onDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x < -SWIPE_PX) go(1);
        else if (info.offset.x > SWIPE_PX) go(-1);
    };

    const control =
        'flex size-12 items-center justify-center rounded-[5px] border border-white/15 bg-white/5 text-white backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

    return (
        <DialogPrimitive.Root open={open} onOpenChange={(value) => !value && onClose()}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-navy-dark/[0.97] backdrop-blur-xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                <DialogPrimitive.Content
                    aria-describedby={undefined}
                    className='fixed inset-0 z-50 flex flex-col text-white outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0'>
                    <div className='flex items-center justify-between gap-4 px-4 py-4 sm:px-8'>
                        <p className='font-poppins text-sm text-white/60 tabular-nums'>
                            <span className='text-white'>{String(current + 1).padStart(2, '0')}</span> /{' '}
                            {String(photos.length).padStart(2, '0')}
                        </p>
                        <DialogPrimitive.Title className='hidden truncate text-sm text-white/80 sm:block'>
                            {photo?.alt}
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Close className={cn(control, 'size-11')} aria-label='Close gallery'>
                            <X className='size-5' aria-hidden='true' />
                        </DialogPrimitive.Close>
                    </div>

                    <div className='relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24'>
                        <AnimatePresence initial={false} custom={direction} mode='popLayout'>
                            {photo ? (
                                <m.div
                                    key={photo.src}
                                    custom={direction}
                                    variants={{
                                        enter: (d: number) => ({ opacity: 0, x: d * 80 }),
                                        center: { opacity: 1, x: 0 },
                                        exit: (d: number) => ({ opacity: 0, x: d * -80 })
                                    }}
                                    initial='enter'
                                    animate='center'
                                    exit='exit'
                                    transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                                    drag='x'
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.6}
                                    onDragEnd={onDragEnd}
                                    className={cn(
                                        'relative max-h-[calc(100dvh-220px)] max-w-full cursor-grab overflow-hidden rounded-[5px] active:cursor-grabbing',
                                        fit === 'contain'
                                            ? 'h-[calc(100dvh-220px)] w-full'
                                            : 'aspect-[3/4] h-full w-auto shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]'
                                    )}>
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes='(min-width: 640px) 60vh, 90vw'
                                        draggable={false}
                                        className={cn(
                                            'select-none',
                                            fit === 'contain' ? 'object-contain' : 'object-cover'
                                        )}
                                    />
                                </m.div>
                            ) : null}
                        </AnimatePresence>
                        <button
                            type='button'
                            aria-label='Previous photo'
                            onClick={() => go(-1)}
                            className={cn(control, 'absolute left-6 hidden sm:flex')}>
                            <ChevronLeft className='size-6' aria-hidden='true' />
                        </button>
                        <button
                            type='button'
                            aria-label='Next photo'
                            onClick={() => go(1)}
                            className={cn(control, 'absolute right-6 hidden sm:flex')}>
                            <ChevronRight className='size-6' aria-hidden='true' />
                        </button>
                    </div>

                    <div
                        ref={stripRef}
                        className='mx-auto flex max-w-full [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-5 sm:px-8'>
                        {photos.map((item, i) => (
                            <button
                                key={item.src}
                                type='button'
                                data-index={i}
                                aria-label={`Show photo ${i + 1}`}
                                aria-current={i === current ? 'true' : undefined}
                                onClick={() => {
                                    setDirection(i > current ? 1 : -1);
                                    onIndex(i);
                                }}
                                className={cn(
                                    'relative h-16 w-12 shrink-0 overflow-hidden rounded-[4px] ring-2 transition-[opacity,box-shadow] duration-200',
                                    i === current ? 'ring-coral' : 'opacity-45 ring-transparent hover:opacity-90'
                                )}>
                                <Image src={item.src} alt='' fill sizes='48px' className='object-cover' />
                            </button>
                        ))}
                    </div>
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}

/** Bento grid of the newest photos; every tile opens the full-screen lightbox, the last one shows the rest count. */
export function LifeGallery({ photos }: { photos: ReadonlyArray<ImageAsset> }) {
    const [index, setIndex] = useState<number | null>(null);
    const tiles = photos.slice(0, SLOTS.length);
    const remaining = photos.length - tiles.length;

    return (
        <>
            <div className='grid grid-flow-row-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 lg:grid-cols-4 lg:grid-rows-[250px_250px_250px] lg:gap-4'>
                {tiles.map((photo, i) => {
                    const isMore = i === tiles.length - 1 && remaining > 0;
                    return (
                        <button
                            key={photo.src}
                            type='button'
                            onClick={() => setIndex(i)}
                            aria-label={isMore ? `View all ${photos.length} photos` : `Open photo: ${photo.alt}`}
                            className={cn(
                                'group relative overflow-hidden rounded-[5px] bg-navy/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                SLOTS[i]
                            )}>
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes='(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw'
                                className='object-cover'
                            />
                            {isMore ? (
                                <span className='absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy/75 text-white transition-colors duration-300 group-hover:bg-navy/85'>
                                    <Images className='size-6' strokeWidth={2} aria-hidden='true' />
                                    <span className='font-poppins text-3xl font-semibold'>+{remaining}</span>
                                    <span className='text-sm text-white/80'>View all photos</span>
                                </span>
                            ) : (
                                <span
                                    aria-hidden='true'
                                    className='absolute inset-0 flex items-center justify-center bg-navy-dark/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none'>
                                    <span className='flex size-12 items-center justify-center rounded-full bg-white text-navy'>
                                        <ZoomIn className='size-5' strokeWidth={2.2} />
                                    </span>
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
            <Lightbox photos={photos} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
        </>
    );
}

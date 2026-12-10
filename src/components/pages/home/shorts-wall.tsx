'use client';

import { useState } from 'react';

import Image from 'next/image';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Play, X } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface WallShort {
    youtubeId: string;
    caption: string;
    poster: { src: string; alt: string };
}

/** Column speeds and directions; the middle column runs down so neighbours slide past each other. */
const COLUMNS = [
    { animation: 'animate-reel-up', duration: '52s', delay: '0s', className: '' },
    { animation: 'animate-reel-down', duration: '44s', delay: '-18s', className: '' },
    { animation: 'animate-reel-up', duration: '60s', delay: '-30s', className: 'hidden sm:block' }
];

function Poster({ short, onPlay, hidden }: { short: WallShort; onPlay: () => void; hidden?: boolean }) {
    return (
        <button
            type='button'
            onClick={onPlay}
            tabIndex={hidden ? -1 : undefined}
            aria-label={`Play video: ${short.caption}`}
            className='group relative block aspect-[9/16] w-full overflow-hidden rounded-[5px] bg-navy-dark text-left shadow-[0_24px_48px_-28px_rgba(32,50,106,0.7)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
            {short.poster.src ? (
                <Image
                    src={short.poster.src}
                    alt=''
                    fill
                    sizes='(min-width: 1024px) 220px, 45vw'
                    className='object-cover transition-[scale,filter] duration-700 ease-out group-hover:scale-105 group-hover:saturate-125'
                />
            ) : null}
            <span
                aria-hidden='true'
                className='absolute inset-0 bg-linear-to-t from-navy-dark/90 via-navy-dark/10 to-transparent'
            />
            <span className='absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-[opacity,scale,background-color] duration-300 group-hover:scale-100 group-hover:bg-coral group-hover:opacity-100 group-focus-visible:opacity-100'>
                <Play className='ml-0.5 size-5 fill-current' aria-hidden='true' />
            </span>
            <span className='absolute inset-x-3.5 bottom-3.5 font-poppins text-sm leading-snug font-semibold text-white'>
                {short.caption}
            </span>
        </button>
    );
}

/**
 * Columns of Shorts drifting up and down (CSS keyframes, paused while hovered). A Short opens in a full-height
 * phone-shaped player; the YouTube iframe only loads then.
 */
export function ShortsWall({ shorts }: { shorts: ReadonlyArray<WallShort> }) {
    const [active, setActive] = useState<WallShort | null>(null);
    const columns = COLUMNS.map((_, column) => shorts.filter((__, index) => index % COLUMNS.length === column));

    return (
        <>
            <div className='relative grid h-[560px] grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] sm:grid-cols-3 lg:h-[680px] lg:gap-5'>
                {COLUMNS.map((config, column) => (
                    <div key={config.animation + column} className={config.className}>
                        <ul
                            style={{ animationDuration: config.duration, animationDelay: config.delay }}
                            className={cn(
                                'flex flex-col gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none lg:gap-5',
                                config.animation
                            )}>
                            {[false, true].map((hidden) =>
                                columns[column].map((short) => (
                                    <li key={`${short.youtubeId}-${hidden}`} aria-hidden={hidden || undefined}>
                                        <Poster short={short} hidden={hidden} onPlay={() => setActive(short)} />
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                ))}
            </div>

            <DialogPrimitive.Root open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-navy-dark/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                    <DialogPrimitive.Content className='fixed top-1/2 left-1/2 z-50 aspect-[9/16] h-[min(86vh,760px)] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[5px] bg-black shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95'>
                        <DialogPrimitive.Title className='sr-only'>
                            {active?.caption ?? 'YouTube Short'}
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Description className='sr-only'>
                            London Language Club YouTube Short
                        </DialogPrimitive.Description>
                        {active ? (
                            <iframe
                                className='size-full'
                                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                                title={active.caption}
                                allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                                allowFullScreen
                            />
                        ) : null}
                        <DialogPrimitive.Close
                            className='absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'
                            aria-label='Close video'>
                            <X className='size-5' aria-hidden='true' />
                        </DialogPrimitive.Close>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </>
    );
}

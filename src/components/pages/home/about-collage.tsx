'use client';

import { useState } from 'react';

import Image from 'next/image';

import { m, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types';

import { Lightbox } from './life-gallery';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Tile heights for the staggered two-column collage: tall + short on the left, short + tall on the right. */
const TILE = [
    'h-[220px] sm:h-[280px] lg:h-auto lg:min-h-[200px] lg:flex-[1.4]',
    'h-[160px] sm:h-[200px] lg:h-auto lg:min-h-[140px] lg:flex-1',
    'h-[160px] sm:h-[200px] lg:h-auto lg:min-h-[140px] lg:flex-1',
    'h-[220px] sm:h-[280px] lg:h-auto lg:min-h-[200px] lg:flex-[1.4]'
] as const;

/**
 * Four real LLC photos in a staggered two-column collage that stretches to the height of the column beside it. Each
 * tile reveals with a clip wipe on entry and opens the full-screen lightbox (whole photo, no crop) on click.
 */
export function AboutCollage({ photos }: { photos: ReadonlyArray<ImageAsset & { position?: string }> }) {
    const [index, setIndex] = useState<number | null>(null);
    const reducedMotion = useReducedMotion();
    const tiles = photos.slice(0, 4);
    const columns = [tiles.slice(0, 2), tiles.slice(2, 4)];

    return (
        <>
            <div className='grid flex-1 grid-cols-2 gap-3 sm:gap-4'>
                {columns.map((column, c) => (
                    <div key={c} className='flex flex-col gap-3 sm:gap-4'>
                        {column.map((photo, r) => {
                            const i = c * 2 + r;
                            return (
                                <m.button
                                    key={photo.src}
                                    type='button'
                                    onClick={() => setIndex(i)}
                                    aria-label={`Open photo: ${photo.alt}`}
                                    initial={reducedMotion ? false : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
                                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: EASE }}
                                    className={cn(
                                        'group relative min-h-0 w-full overflow-hidden rounded-xl bg-surface-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                        TILE[i]
                                    )}>
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes='(min-width: 1024px) 260px, 50vw'
                                        style={{ objectPosition: photo.position }}
                                        className='object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none'
                                    />
                                    <span className='absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-md bg-surface text-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100'>
                                        <Expand className='size-4' aria-hidden='true' />
                                    </span>
                                </m.button>
                            );
                        })}
                    </div>
                ))}
            </div>
            <Lightbox photos={tiles} index={index} onIndex={setIndex} onClose={() => setIndex(null)} fit='contain' />
        </>
    );
}

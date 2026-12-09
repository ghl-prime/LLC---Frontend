'use client';

import { useState } from 'react';

import Image from 'next/image';

import { Play } from 'lucide-react';

interface ShortCardProps {
    youtubeId: string;
    title: string;
    caption: string;
    poster: { src: string; alt: string };
}

/**
 * Phone-shaped Short: poster, caption and play button until clicked, then the YouTube player (autoplaying) loads in
 * its place. Loading the iframe on demand keeps four YouTube embeds off the initial page load.
 */
export function ShortCard({ youtubeId, title, caption, poster }: ShortCardProps) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className='relative aspect-[9/16] overflow-hidden rounded-[5px] bg-navy-dark shadow-[0_30px_60px_-30px_rgba(32,50,106,0.55)]'>
            {playing ? (
                <iframe
                    className='size-full'
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                    title={`${title} — ${caption}`}
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                    allowFullScreen
                />
            ) : (
                <button
                    type='button'
                    onClick={() => setPlaying(true)}
                    aria-label={`Play video: ${caption}`}
                    className='group absolute inset-0 text-left focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none focus-visible:ring-inset'>
                    {poster.src ? (
                        <Image
                            src={poster.src}
                            alt=''
                            fill
                            sizes='(min-width: 1024px) 220px, 45vw'
                            className='object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none'
                        />
                    ) : null}
                    <span
                        aria-hidden='true'
                        className='absolute inset-0 bg-linear-to-t from-navy-dark/90 via-navy-dark/10 to-transparent transition-colors duration-500 group-hover:via-navy-dark/30'
                    />
                    <span className='absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-[background-color,scale] duration-300 group-hover:scale-110 group-hover:bg-coral'>
                        <Play className='ml-0.5 size-5 fill-current' aria-hidden='true' />
                    </span>
                    <span className='absolute inset-x-4 bottom-4 flex flex-col gap-0.5 text-white'>
                        <span className='font-poppins text-[15px] leading-snug font-semibold'>{caption}</span>
                        <span className='text-xs text-white/70'>YouTube Short</span>
                    </span>
                </button>
            )}
        </div>
    );
}

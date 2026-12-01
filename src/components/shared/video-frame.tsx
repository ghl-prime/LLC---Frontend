import type { ReactNode } from 'react';

import Image from 'next/image';

import { Maximize, Play, Volume2 } from 'lucide-react';

import { VideoLauncher } from '@/components/shared/video-launcher';
import { cn } from '@/lib/utils';
import type { Video } from '@/types';

interface PlayerBarProps {
    duration?: string;
    progress: 'sixth' | 'fifth';
}

function PlayerBar({ duration, progress }: PlayerBarProps) {
    return (
        <div className='flex items-center justify-between gap-4 bg-navy-dark px-4 py-2 text-white'>
            <div className='flex items-center gap-2'>
                <Play className='size-5 transition-transform duration-150 group-hover:scale-110' aria-hidden='true' />
                <span className='type-mono tabular-nums'>0:00 / {duration}</span>
            </div>
            <div className='h-1 flex-1 overflow-hidden rounded-full bg-white/30'>
                <div className={cn('h-full rounded-full bg-coral', progress === 'sixth' ? 'w-1/6' : 'w-1/5')} />
            </div>
            <div className='flex items-center gap-2'>
                <Volume2 className='size-[18px]' aria-hidden='true' />
                <Maximize className='size-[18px]' aria-hidden='true' />
            </div>
        </div>
    );
}

interface VideoFrameProps {
    video: Video;
    title: string;
    /**
     * `overlay` – controls float over the bottom of the poster (About page).
     * `bar`     – poster (or custom `media`) with a navy player bar underneath (Home, Services).
     */
    variant: 'overlay' | 'bar';
    /** Poster height utility, e.g. `h-[320px]`. */
    heightClassName: string;
    media?: ReactNode;
    progress?: 'sixth' | 'fifth';
    className?: string;
    sizes?: string;
}

export function VideoFrame({
    video,
    title,
    variant,
    heightClassName,
    media,
    progress = 'sixth',
    className,
    sizes = '(min-width: 1024px) 50vw, 100vw'
}: VideoFrameProps) {
    const poster = media ?? (
        <div className={cn('relative w-full', heightClassName)}>
            <Image src={video.poster.src} alt={video.poster.alt} fill sizes={sizes} className='object-cover' />
        </div>
    );

    if (variant === 'bar') {
        return (
            <VideoLauncher
                title={title}
                youtubeId={video.youtubeId}
                src={video.src}
                poster={video.poster.src}
                className={cn('overflow-hidden rounded-xl shadow-raised', className)}>
                {poster}
                <PlayerBar duration={video.duration} progress={progress} />
            </VideoLauncher>
        );
    }

    return (
        <VideoLauncher
            title={title}
            youtubeId={video.youtubeId}
            src={video.src}
            poster={video.poster.src}
            className={cn('overflow-hidden rounded-xl shadow-raised', className)}>
            <div className={cn('relative bg-navy-dark', heightClassName)}>
                <Image src={video.poster.src} alt={video.poster.alt} fill sizes={sizes} className='object-cover' />
                <div className='absolute inset-0 flex flex-col justify-end bg-linear-to-t from-navy-dark/80 via-transparent to-transparent p-4'>
                    <div className='flex items-center justify-between text-white'>
                        <div className='flex items-center gap-2'>
                            <Play
                                className='size-6 transition-transform duration-150 group-hover:scale-110'
                                aria-hidden='true'
                            />
                            <span className='type-mono tabular-nums'>0:00 / {video.duration}</span>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Volume2 className='size-5' aria-hidden='true' />
                            <Maximize className='size-5' aria-hidden='true' />
                        </div>
                    </div>
                </div>
            </div>
        </VideoLauncher>
    );
}

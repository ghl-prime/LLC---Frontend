'use client';

import type { ReactNode } from 'react';

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

interface VideoLauncherProps {
    title: string;
    /** Self-hosted MP4 (downloaded from the live site into `public/videos`). */
    src?: string;
    /** YouTube video id (e.g. the "Find Out More About Us" shorts). */
    youtubeId?: string;
    /** `portrait` for YouTube Shorts (9:16), `landscape` otherwise. */
    orientation?: 'landscape' | 'portrait';
    poster?: string;
    className?: string;
    children: ReactNode;
}

/**
 * Makes a video thumbnail interactive: opens a shadcn Dialog with either the self-hosted MP4 or a
 * privacy-enhanced YouTube embed. Falls back to the LLC YouTube channel when no source is configured.
 */
export function VideoLauncher({
    title,
    src,
    youtubeId,
    orientation = 'landscape',
    poster,
    className,
    children
}: VideoLauncherProps) {
    const classes = cn('group block w-full text-left', className);

    if (!src && !youtubeId) {
        return (
            <a
                href={siteConfig.socials.youtube}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Watch “${title}” on YouTube`}
                className={classes}>
                {children}
            </a>
        );
    }

    const portrait = orientation === 'portrait';

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button type='button' aria-label={`Play video: ${title}`} className={classes}>
                    {children}
                </button>
            </DialogTrigger>
            <DialogContent className={portrait ? 'max-w-sm' : undefined}>
                <DialogTitle className='sr-only'>{title}</DialogTitle>
                <div className={cn('w-full', portrait ? 'aspect-[9/16] max-h-[85vh]' : 'aspect-video')}>
                    {src ? (
                        <video
                            className='size-full bg-navy-dark'
                            src={src}
                            poster={poster}
                            controls
                            autoPlay
                            playsInline>
                            <track kind='captions' />
                        </video>
                    ) : (
                        <iframe
                            className='size-full'
                            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                            title={title}
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                            allowFullScreen
                        />
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}

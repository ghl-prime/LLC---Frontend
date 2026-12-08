'use client';

import { useRef, useState } from 'react';

import { Play } from 'lucide-react';

import { cn } from '@/lib/utils';

function formatTime(seconds: number) {
    const whole = Math.round(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/**
 * Square intro video in an offset frame. Before it plays it shows its first frame, a dark wash and a large coral play
 * button with a pulse ring; clicking starts it with sound and hands over to the native controls.
 */
export function StudyVideo({ src, title }: { src: string; title: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);
    const [duration, setDuration] = useState<number | null>(null);

    const start = () => {
        const video = videoRef.current;
        if (!video) return;
        setStarted(true);
        video.play().catch(() => setStarted(false));
    };

    return (
        <div className='relative'>
            {/* Offset brand frame behind the video. */}
            <div
                aria-hidden='true'
                className='absolute inset-0 translate-x-4 translate-y-4 rounded-[5px] border-2 border-coral/60'
            />
            <div className='relative aspect-square overflow-hidden rounded-[5px] bg-navy-dark shadow-[0_40px_80px_-40px_rgba(32,50,106,0.6)]'>
                <video
                    ref={videoRef}
                    className='size-full object-cover'
                    src={`${src}#t=0.1`}
                    controls={started}
                    preload='metadata'
                    playsInline
                    aria-label={title}
                    onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}>
                    <track kind='captions' />
                </video>

                <button
                    type='button'
                    onClick={start}
                    aria-label={`Play video: ${title}`}
                    className={cn(
                        'group absolute inset-0 flex items-center justify-center bg-linear-to-t from-navy-dark/80 via-navy-dark/20 to-transparent transition-opacity duration-500',
                        started && 'pointer-events-none opacity-0'
                    )}>
                    <span className='relative flex size-20 items-center justify-center'>
                        <span
                            aria-hidden='true'
                            className='absolute inset-0 animate-ping rounded-full bg-coral/50 [animation-duration:2.2s] motion-reduce:hidden'
                        />
                        <span className='relative flex size-20 items-center justify-center rounded-full bg-coral text-white shadow-[0_12px_30px_-8px_rgba(255,101,117,0.8)] transition-transform duration-300 ease-out group-hover:scale-110'>
                            <Play className='ml-1 size-7 fill-current' aria-hidden='true' />
                        </span>
                    </span>
                    <span className='absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-[5px] border border-white/20 bg-white/10 px-4 py-3 text-left text-white backdrop-blur-md'>
                        <span className='font-poppins text-[15px] font-semibold'>{title}</span>
                        {duration ? (
                            <span className='text-sm text-white/75 tabular-nums'>{formatTime(duration)}</span>
                        ) : null}
                    </span>
                </button>
            </div>
        </div>
    );
}

'use client';

import { useEffect, useRef, useState } from 'react';

import { Volume2, VolumeX } from 'lucide-react';

interface HeroVideoProps {
    src: string;
    poster: string;
    unmuteLabel: string;
}

/**
 * Full-width autoplaying intro video, as on the live site: starts muted with a centred "Tap to Unmute" card and a
 * round sound toggle at the bottom centre. Paused for visitors who prefer reduced motion.
 */
export function HeroVideo({ src, poster, unmuteLabel }: HeroVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);
    const [prompted, setPrompted] = useState(true);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            video.pause();
            return;
        }
        video.play().catch(() => {
            /* Autoplay can be blocked (e.g. data-saver); the poster stays visible. */
        });
    }, []);

    const setSound = (nextMuted: boolean) => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = nextMuted;
        setMuted(nextMuted);
        setPrompted(false);
        if (!nextMuted) video.play().catch(() => undefined);
    };

    return (
        <>
            <video
                ref={videoRef}
                className='absolute inset-0 size-full object-cover'
                src={src}
                poster={poster}
                muted
                loop
                playsInline
                preload='metadata'
                aria-label='London Language Club introduction video'
            />
            {prompted ? (
                <button
                    type='button'
                    onClick={() => setSound(false)}
                    className='absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-2xl border-2 border-white/30 bg-black/70 px-[35px] py-[25px] text-white transition-colors duration-150 hover:bg-black/80'>
                    <Volume2 className='size-6' aria-hidden='true' />
                    <span className='font-heading text-lg font-bold'>{unmuteLabel}</span>
                </button>
            ) : null}
            <button
                type='button'
                onClick={() => setSound(!muted)}
                aria-label={muted ? 'Turn video sound on' : 'Turn video sound off'}
                aria-pressed={!muted}
                className='absolute bottom-5 left-1/2 z-10 flex size-[60px] -translate-x-1/2 items-center justify-center rounded-full bg-black/70 text-white shadow-card transition-colors duration-150 hover:bg-black/85'>
                {muted ? (
                    <VolumeX className='size-6' aria-hidden='true' />
                ) : (
                    <Volume2 className='size-6' aria-hidden='true' />
                )}
            </button>
        </>
    );
}

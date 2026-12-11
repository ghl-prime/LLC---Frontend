'use client';

import { useEffect, useRef, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Maximize2, Volume2, VolumeX, X } from 'lucide-react';

interface HeroVideoProps {
    src: string;
    poster: string;
}

/**
 * Muted, looping hero video that always plays (it restarts itself if the browser pauses it), with a small sound
 * toggle and an expand button that opens the video full screen in a popup with controls.
 */
export function HeroVideo({ src, poster }: HeroVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const popupRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        // Muted autoplay is allowed everywhere, but React does not always reflect `muted` before the first play()
        // call, so set it on the element itself first.
        video.defaultMuted = true;
        video.muted = true;
        const play = () => {
            video.play().catch(() => {
                /* Autoplay can be blocked (power or data saver); the retries below start it on the next chance. */
            });
        };
        const resume = () => {
            if (document.visibilityState === 'visible' && video.paused) play();
        };
        if (video.readyState === 0) video.load();
        play();
        // Keep it playing: restart whenever the browser pauses it (tab switch, power saving, stalled stream).
        video.addEventListener('pause', resume);
        video.addEventListener('canplay', resume);
        video.addEventListener('loadeddata', resume);
        document.addEventListener('visibilitychange', resume);
        // Browsers that block autoplay allow it after any user gesture, so retry on the first one.
        const gestures = ['pointerdown', 'touchstart', 'keydown', 'scroll'] as const;
        gestures.forEach((type) => window.addEventListener(type, resume, { passive: true }));
        // And whenever the video scrolls back into view.
        const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && resume(), { threshold: 0.25 });
        observer.observe(video);
        return () => {
            video.removeEventListener('pause', resume);
            video.removeEventListener('canplay', resume);
            video.removeEventListener('loadeddata', resume);
            document.removeEventListener('visibilitychange', resume);
            gestures.forEach((type) => window.removeEventListener(type, resume));
            observer.disconnect();
        };
    }, []);

    const toggleSound = () => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !muted;
        setMuted(!muted);
        if (muted) video.play().catch(() => undefined);
    };

    const openPopup = () => {
        // Silence the hero video so only the popup plays sound.
        const video = videoRef.current;
        if (video) video.muted = true;
        setMuted(true);
        setOpen(true);
    };

    // Start the popup where the hero video is, with sound.
    const startPopup = () => {
        const popup = popupRef.current;
        if (!popup) return;
        popup.currentTime = videoRef.current?.currentTime ?? 0;
        popup.muted = false;
        popup.play().catch(() => {
            popup.muted = true;
            popup.play().catch(() => undefined);
        });
    };

    const iconButton =
        'flex size-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/60';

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
                autoPlay
                preload='auto'
                aria-hidden='true'
            />
            <div className='absolute top-5 right-5 z-20 flex gap-2 lg:top-8 lg:right-8'>
                <button type='button' onClick={openPopup} aria-label='Watch video full screen' className={iconButton}>
                    <Maximize2 className='size-[18px]' aria-hidden='true' />
                </button>
                <button
                    type='button'
                    onClick={toggleSound}
                    aria-label={muted ? 'Turn video sound on' : 'Turn video sound off'}
                    aria-pressed={!muted}
                    className={iconButton}>
                    {muted ? (
                        <VolumeX className='size-[18px]' aria-hidden='true' />
                    ) : (
                        <Volume2 className='size-[18px]' aria-hidden='true' />
                    )}
                </button>
            </div>

            <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className='fixed inset-0 z-50 bg-black data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                    <DialogPrimitive.Content
                        aria-describedby={undefined}
                        className='fixed inset-0 z-50 flex items-center justify-center outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95'>
                        <DialogPrimitive.Title className='sr-only'>London Language Club video</DialogPrimitive.Title>
                        <video
                            ref={popupRef}
                            className='size-full object-contain'
                            src={src}
                            poster={poster}
                            controls
                            playsInline
                            loop
                            onLoadedMetadata={startPopup}
                        />
                        <DialogPrimitive.Close
                            aria-label='Close video'
                            className='absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-coral focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:top-6 sm:right-6'>
                            <X className='size-5' aria-hidden='true' />
                        </DialogPrimitive.Close>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </>
    );
}

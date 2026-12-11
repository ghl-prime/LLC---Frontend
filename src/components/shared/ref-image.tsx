'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

interface RefImageProps {
    src: string;
    /** Local image shown when `src` cannot load (Stitch reference links need a Google sign-in). */
    fallback?: string;
    alt: string;
    className?: string;
    /** Fill the nearest positioned parent, like next/image `fill`. */
    fill?: boolean;
}

/**
 * Plain <img> for the temporary Stitch reference photos. They are loaded by the visitor's browser (the Next image
 * optimizer cannot follow Google's sign-in redirect) and swap to a local photo if the link fails.
 */
export function RefImage({ src, fallback, alt, className, fill = false }: RefImageProps) {
    // 0 = reference link, 1 = local fallback, 2 = nothing left to show.
    const [attempt, setAttempt] = useState(0);
    const ref = useRef<HTMLImageElement>(null);

    // The reference link can fail before hydration, when React's onError is not attached yet: catch that here.
    useEffect(() => {
        const img = ref.current;
        if (img?.complete && img.naturalWidth === 0) setAttempt((value) => value + 1);
    }, [attempt]);

    if (attempt === 2 || (attempt === 1 && !fallback)) return null;
    const current = attempt === 1 ? fallback : src;

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            ref={ref}
            src={current}
            alt={alt}
            loading='lazy'
            decoding='async'
            referrerPolicy='no-referrer'
            onError={() => setAttempt((value) => value + 1)}
            className={cn(fill && 'absolute inset-0 size-full', 'object-cover', className)}
        />
    );
}

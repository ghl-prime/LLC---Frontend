'use client';

import { useState } from 'react';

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
    if (attempt === 2 || (attempt === 1 && !fallback)) return null;
    const current = attempt === 1 ? fallback : src;
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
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

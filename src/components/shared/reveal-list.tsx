'use client';

import { type ComponentProps, useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

/**
 * A <ul> whose items animate in one by one the first time the list scrolls into view. Items opt in with
 * `group-data-[reveal=armed]/reveal:opacity-0 group-data-[reveal=shown]/reveal:animate-rise-in` and a per-item
 * `animationDelay`. Without JS, without IntersectionObserver, or with reduced motion, the list simply shows.
 */
export function RevealList({ className, ...props }: ComponentProps<'ul'>) {
    const ref = useRef<HTMLUListElement>(null);
    const [state, setState] = useState<'idle' | 'armed' | 'shown'>('idle');

    useLayoutEffect(() => {
        const list = ref.current;
        if (!list || !('IntersectionObserver' in window)) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const update = setState;
        update('armed');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                update('shown');
                observer.disconnect();
            },
            { threshold: 0.25 }
        );
        observer.observe(list);
        return () => observer.disconnect();
    }, []);

    return <ul ref={ref} data-reveal={state} className={cn('group/reveal', className)} {...props} />;
}

/** Classes for a RevealList item; pair with `style={{ animationDelay }}`. */
export const revealItem =
    'group-data-[reveal=armed]/reveal:opacity-0 group-data-[reveal=shown]/reveal:animate-rise-in';

'use client';

import { type ReactNode, useEffect, useState } from 'react';

/**
 * Sticky header wrapper that sets `data-scrolled` once the page has scrolled, so the header can tighten with
 * `group-data-[scrolled=true]:` classes (shorter bar, smaller logo).
 */
export function HeaderShell({ children }: Readonly<{ children: ReactNode }>) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <header data-scrolled={scrolled} className='group sticky top-0 z-40 bg-surface shadow-header'>
            {children}
        </header>
    );
}

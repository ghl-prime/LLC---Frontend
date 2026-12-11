'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

import { usePathname } from 'next/navigation';

/**
 * Every link navigation opens the new page at the very top (top bar and header included), or at the URL's #anchor.
 * Next.js alone only scrolls to the changed segment, and skips scrolling when that segment is already partly on
 * screen, so a click from the footer could open the next page mid-way. Back / Forward keep the browser's restored
 * position. Instant jump: no smooth scroll on navigation.
 */
export function ScrollToTop() {
    const pathname = usePathname();
    const fromHistory = useRef(false);
    const firstRender = useRef(true);

    useEffect(() => {
        const onPop = () => {
            fromHistory.current = true;
        };
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    useLayoutEffect(() => {
        // First load / refresh: the browser already places the page (top, #anchor or restored position).
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        if (fromHistory.current) {
            fromHistory.current = false;
            return;
        }

        const hash = window.location.hash;
        const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
        if (target) {
            target.scrollIntoView({ block: 'start' });
            return;
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        // Next may still apply its own segment scroll after commit; pin the top once more on the next frame.
        const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    return null;
}

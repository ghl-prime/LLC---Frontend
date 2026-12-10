'use client';

import { useEffect, useRef } from 'react';

import { usePathname } from 'next/navigation';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling for wheel / trackpad, driven by GSAP's ticker so scroll and ScrollTrigger animations
 * share one frame clock. Touch scrolling stays native. Off when the user prefers reduced motion.
 * Scrollable panels inside the page need `data-lenis-prevent`.
 *
 * On every link navigation the page jumps straight to the top (or to the URL's #anchor); Back / Forward keep the
 * browser's restored position. Lenis keeps its own scroll target, so without this it would ease the new page back
 * towards the previous page's position (pages opening mid-way).
 */
export function SmoothScroll() {
    const lenisRef = useRef<Lenis | null>(null);
    const fromHistory = useRef(false);
    const firstRender = useRef(true);
    const pathname = usePathname();

    // Back / Forward: let the browser restore the old position instead of jumping to the top.
    useEffect(() => {
        const onPop = () => {
            fromHistory.current = true;
        };
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -100 }, autoRaf: false });
        lenisRef.current = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    useEffect(() => {
        // First load / refresh: the browser already places the page (top, #anchor or restored position).
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        const lenisNow = lenisRef.current;
        if (fromHistory.current) {
            fromHistory.current = false;
            // Sync Lenis to wherever the browser restored the page, so it doesn't ease away from it.
            const frame = requestAnimationFrame(() => {
                lenisNow?.scrollTo(window.scrollY, { immediate: true, force: true });
                ScrollTrigger.refresh();
            });
            return () => cancelAnimationFrame(frame);
        }

        const hash = window.location.hash;
        const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
        const lenis = lenisNow;

        if (target) {
            if (lenis) lenis.scrollTo(target, { offset: -100, immediate: true, force: true });
            else target.scrollIntoView();
        } else {
            lenis?.scrollTo(0, { immediate: true, force: true });
            window.scrollTo(0, 0);
        }

        // The new page's layout changes every trigger position; re-measure once it has painted.
        const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    return null;
}

'use client';

import { useEffect } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling for wheel / trackpad, driven by GSAP's ticker so scroll and ScrollTrigger animations
 * share one frame clock. Touch scrolling stays native. Off when the user prefers reduced motion.
 * Scrollable panels inside the page need `data-lenis-prevent`.
 */
export function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -100 }, autoRaf: false });
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    return null;
}

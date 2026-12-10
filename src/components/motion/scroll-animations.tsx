'use client';

import { usePathname } from 'next/navigation';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Elements that animate themselves (Reveal, the Student Journey route) or must stay put. */
const SKIP = "[data-reveal], [data-motion='off'], [data-slot='accordion'], [role='dialog'], nav";
const EASE = 'expo.out';
const START = 'top 88%';

/**
 * Site-wide scroll motion, applied automatically to every page (re-run on navigation):
 * - section titles (h1/h2) rise out of a clip mask (styles only, no DOM rewrites),
 * - paragraphs and eyebrows fade up, buttons fade up from a slight scale,
 * - list cards and articles stagger in, large images settle from a 1.12 zoom.
 * Only content below the fold at load is animated, so nothing visible flickers during hydration.
 * Primary buttons are magnetic on fine pointers. Everything is skipped under reduced motion.
 */
export function ScrollAnimations() {
    const pathname = usePathname();

    useGSAP(
        (context) => {
            // Wait a frame so the new route's DOM is committed and laid out.
            const frame = requestAnimationFrame(() => {
                context.add(() => setup());
            });
            return () => cancelAnimationFrame(frame);
        },
        { dependencies: [pathname], revertOnUpdate: true }
    );

    return null;
}

function setup() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
        const fold = window.innerHeight * 0.92;
        const below = (el: Element) => el.getBoundingClientRect().top > fold;
        const pick = (selector: string) =>
            Array.from(main.querySelectorAll<HTMLElement>(selector)).filter((el) => !el.closest(SKIP) && below(el));

        const cards = pick('section ul > li, section article');
        const inCard = (el: Element) => cards.some((card) => card !== el && card.contains(el));

        // Titles: rise out of a clip mask. Animates styles only - never rewrites the heading's DOM, which React owns
        // (splitting text nodes made React's later updates fail with "removeChild ... not a child of this node").
        const titles = pick('h1, h2').filter((el) => !inCard(el));
        for (const title of titles) {
            gsap.fromTo(
                title,
                { clipPath: 'inset(0 0 100% 0)', yPercent: 30 },
                {
                    clipPath: 'inset(0 0 -10% 0)',
                    yPercent: 0,
                    duration: 1.1,
                    ease: EASE,
                    clearProps: 'clipPath,transform',
                    scrollTrigger: { trigger: title, start: START, once: true }
                }
            );
        }

        // Text and buttons: batched fade-up so neighbours enter together with a short stagger.
        const insideTitle = (el: Element) => titles.some((title) => title.contains(el));
        const texts = pick('section p').filter((el) => !inCard(el) && !insideTitle(el));
        const buttons = pick("[data-slot='button'], .btn-premium").filter((el) => !inCard(el));
        reveal(texts, { y: 20 }, 0.06);
        reveal(buttons, { y: 16, scale: 0.96 }, 0.08);

        // Cards: staggered rise.
        reveal(cards, { y: 36 }, 0.08, 0.9);

        // Images: settle from a gentle zoom (composes with Tailwind's `scale` hover utilities).
        const images = pick('section img').filter((img) => img.getBoundingClientRect().width > 160);
        for (const image of images) {
            gsap.fromTo(
                image,
                { scale: 1.12 },
                {
                    scale: 1,
                    duration: 1.6,
                    ease: EASE,
                    scrollTrigger: { trigger: image, start: 'top 95%', once: true }
                }
            );
        }
    });

    // Magnetic primary buttons (site-wide, header included).
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const cleanups = Array.from(document.querySelectorAll<HTMLElement>('.btn-premium, [data-magnetic]')).map(
            (el) => {
                const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
                const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
                const move = (event: PointerEvent) => {
                    const rect = el.getBoundingClientRect();
                    xTo((event.clientX - (rect.left + rect.width / 2)) * 0.22);
                    yTo((event.clientY - (rect.top + rect.height / 2)) * 0.3);
                };
                const leave = () => {
                    xTo(0);
                    yTo(0);
                };
                el.addEventListener('pointermove', move);
                el.addEventListener('pointerleave', leave);
                return () => {
                    el.removeEventListener('pointermove', move);
                    el.removeEventListener('pointerleave', leave);
                };
            }
        );
        return () => cleanups.forEach((cleanup) => cleanup());
    });

    // Late layout shifts (images, fonts, streamed sections) move trigger points: refresh, debounced.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(main);

    return () => {
        clearTimeout(timer);
        observer.disconnect();
        mm.revert();
    };
}

/** Hide `targets` now, then fade them up in batches as they scroll in. */
function reveal(targets: HTMLElement[], from: gsap.TweenVars, stagger: number, duration = 0.8) {
    if (targets.length === 0) return;
    gsap.set(targets, { opacity: 0, ...from });
    ScrollTrigger.batch(targets, {
        start: START,
        once: true,
        onEnter: (batch) =>
            gsap.to(batch, {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration,
                ease: EASE,
                stagger,
                overwrite: true,
                clearProps: 'opacity,scale'
            })
    });
}

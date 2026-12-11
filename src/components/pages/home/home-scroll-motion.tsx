'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Never touched: self-animating or interactive areas, dialogs and anything opted out. */
const SKIP = "[data-motion='off'], [role='dialog'], [data-slot^='carousel'], [aria-roledescription='carousel'], video";
/** Content photos smaller than this stay still (thumbnails, cards, avatars). */
const MIN_PHOTO_HEIGHT = 320;

/**
 * Home page scroll motion (AGENTS.md rule 4 overridden for the home page at the user's request). Scroll-linked only,
 * so nothing hides content at rest and every element ends where the layout puts it:
 * - hero: the campus backdrop drifts slower than the page, the copy and video ease up and soften only while
 *   leaving the viewport,
 * - full-bleed section backdrops drift inside their own clipped section (parallax),
 * - large content photos drift a few percent inside their own clipped frame.
 * Transforms stay inside `overflow-hidden` parents, so no horizontal overflow. Off under reduced motion.
 */
export function HomeScrollMotion() {
    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const hero = document.querySelector<HTMLElement>('section[aria-labelledby="home-hero-title"]');
            if (hero) {
                const bg = hero.querySelector('[data-hero-bg]');
                const content = hero.querySelector('[data-hero-content]');
                if (bg) {
                    gsap.fromTo(
                        bg,
                        { yPercent: 0, scale: 1.08 },
                        {
                            yPercent: 14,
                            scale: 1.08,
                            ease: 'none',
                            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
                        }
                    );
                }
                if (content) {
                    gsap.to(content, {
                        y: -60,
                        opacity: 0.25,
                        ease: 'none',
                        // Starts only once half the hero has scrolled away: fully readable while in view.
                        scrollTrigger: { trigger: hero, start: 'center top', end: 'bottom top', scrub: true }
                    });
                }
            }

            const sections = gsap.utils.toArray<HTMLElement>('main section').filter((s) => s !== hero);
            for (const section of sections) {
                if (section.closest(SKIP)) continue;

                // Full-bleed backdrop: an <img> placed directly in the section (Next `fill`), clipped by the section.
                const backdrop = section.querySelector<HTMLImageElement>(':scope > img');
                if (backdrop && getComputedStyle(section).overflow !== 'visible') {
                    gsap.fromTo(
                        backdrop,
                        { yPercent: -8, scale: 1.18 },
                        {
                            yPercent: 8,
                            scale: 1.18,
                            ease: 'none',
                            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
                        }
                    );
                }

                // Large content photos drift inside their own clipped frame.
                for (const img of section.querySelectorAll<HTMLImageElement>('img')) {
                    if (img === backdrop || img.closest(SKIP)) continue;
                    const frame = img.parentElement;
                    if (!frame || getComputedStyle(frame).overflow === 'visible') continue;
                    const style = getComputedStyle(img);
                    if (style.position !== 'absolute') continue;
                    // A CSS transform transition would make the scrubbed motion lag behind the scroll.
                    if (/transform|all/.test(style.transitionProperty) && style.transitionDuration !== '0s') continue;
                    if (frame.getBoundingClientRect().height < MIN_PHOTO_HEIGHT) continue;
                    gsap.fromTo(
                        img,
                        { yPercent: -5, scale: 1.12 },
                        {
                            yPercent: 5,
                            scale: 1.12,
                            ease: 'none',
                            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true }
                        }
                    );
                }
            }

            // Late images and fonts move trigger positions; re-measure once everything has loaded.
            const refresh = () => ScrollTrigger.refresh();
            window.addEventListener('load', refresh);
            return () => window.removeEventListener('load', refresh);
        });

        return () => mm.revert();
    });

    return null;
}

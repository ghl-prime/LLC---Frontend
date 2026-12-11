import type { Easing } from 'framer-motion';

/**
 * Entrance presets: short travel, soft ease-out. Names follow the familiar Elementor vocabulary, but the motion is
 * deliberately subtler (24–40px instead of 100%, ~0.7s). Plain module (no 'use client') so server components can
 * import the helpers below.
 */
export type EntranceAnimation =
    | 'fadeIn'
    | 'fadeInUp'
    | 'fadeInDown'
    | 'fadeInLeft'
    | 'fadeInRight'
    /** Gentle scale-up from 96% - for compact blocks, never whole sections. */
    | 'zoomIn'
    /** Media: fade + settle from 104% to 100% (put it on the image inside an `overflow-hidden` frame). */
    | 'imageReveal';

/** Duration presets in seconds. */
export const ENTRANCE_DURATION = { fast: 0.5, normal: 0.7, slow: 0.9 } as const;

export type EntranceSpeed = keyof typeof ENTRANCE_DURATION;

/** Smooth "ease-out-quint"-like curve used by every entrance. */
export const EASE_OUT: Easing = [0.22, 1, 0.36, 1];

/** Default travel distance in px for the directional presets. */
export const ENTRANCE_DISTANCE = 32;

/** Delay between siblings in a staggered group (seconds). */
export const STAGGER_STEP = 0.09;

/** In-view trigger: fires when ~20% is visible, slightly before the element reaches the bottom edge. */
export const ENTRANCE_VIEWPORT = { amount: 0.2, margin: '0px 0px -10% 0px' } as const;

/**
 * Keyframes + transition for one entrance. The start offset lives in the keyframes (the pre-animation state is
 * only `opacity: 0`), so the in-view observer measures the element's real, untransformed box.
 */
export function entranceKeyframes(animation: EntranceAnimation, duration: number, delay: number, distance: number) {
    const transition = { duration, delay, ease: EASE_OUT };
    const target: Record<string, Array<string | number>> = { opacity: [0, 1] };

    switch (animation) {
        case 'fadeInUp':
            target.y = [distance, 0];
            break;
        case 'fadeInDown':
            target.y = [-distance, 0];
            break;
        case 'fadeInLeft':
            target.x = [-distance, 0];
            break;
        case 'fadeInRight':
            target.x = [distance, 0];
            break;
        case 'zoomIn':
            target.scale = [0.96, 1];
            break;
        case 'imageReveal':
            target.scale = [1.04, 1];
            return { target, transition: { ...transition, duration: duration * 1.4 } };
        case 'fadeIn':
            break;
    }
    return { target, transition };
}

/** Stagger delay for the n-th item; pass `columns` so every grid row restarts from the left. */
export function stagger(index: number, columns?: number, step: number = STAGGER_STEP): number {
    return (columns ? index % columns : index) * step;
}

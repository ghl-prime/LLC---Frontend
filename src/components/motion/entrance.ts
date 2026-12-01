import type { Easing } from 'framer-motion';

/**
 * Elementor entrance-animation presets, reproduced from Elementor's `animations.min.css`
 * (`@keyframes fadeInUp { from { opacity: 0; transform: translate3d(0, 100%, 0) } }` etc.).
 * Plain module (no 'use client') so server components can import the helpers below.
 */
export type EntranceAnimation =
    | 'fadeIn'
    | 'fadeInUp'
    | 'fadeInDown'
    | 'fadeInLeft'
    | 'fadeInRight'
    | 'zoomIn'
    | 'slideInUp'
    | 'slideInLeft'
    | 'slideInRight';

/** Elementor `.animated` durations: `animated-fast` .75s, default 1.25s, `animated-slow` 2s. */
export const ENTRANCE_DURATION = { fast: 0.75, normal: 1.25, slow: 2 } as const;

export type EntranceSpeed = keyof typeof ENTRANCE_DURATION;

/** CSS `ease` — the timing function Elementor's keyframe animations run with. */
export const CSS_EASE: Easing = [0.25, 0.1, 0.25, 1];

/** CSS `ease-in-out` (Elementor progress bars). */
export const CSS_EASE_IN_OUT: Easing = [0.42, 0, 0.58, 1];

/** Start transform of each preset; every preset ends at opacity 1 / no transform. */
const FROM: Record<EntranceAnimation, { x?: string; y?: string; scale?: number; fade: boolean }> = {
    fadeIn: { fade: true },
    fadeInUp: { y: '100%', fade: true },
    fadeInDown: { y: '-100%', fade: true },
    fadeInLeft: { x: '-100%', fade: true },
    fadeInRight: { x: '100%', fade: true },
    zoomIn: { scale: 0.3, fade: true },
    slideInUp: { y: '100%', fade: false },
    slideInLeft: { x: '-100%', fade: false },
    slideInRight: { x: '100%', fade: false }
};

/**
 * Keyframes + per-value transitions for one entrance. The start transform lives in the keyframes (not in the
 * pre-animation state) so the element keeps its real box until it is revealed — the in-view observer measures the
 * untransformed position, like Elementor's waypoint on an `elementor-invisible` element.
 */
export function entranceKeyframes(animation: EntranceAnimation, duration: number, delay: number) {
    const from = FROM[animation];
    const base = { duration, delay, ease: CSS_EASE };
    const target: Record<string, Array<string | number>> = { opacity: from.fade ? [0, 1] : [1, 1] };
    const transition: Record<string, typeof base & { times?: number[] }> = { opacity: base };

    if (from.x !== undefined) {
        target.x = [from.x, '0%'];
        transition.x = base;
    }
    if (from.y !== undefined) {
        target.y = [from.y, '0%'];
        transition.y = base;
    }
    if (from.scale !== undefined) {
        target.scale = [from.scale, 1];
        transition.scale = base;
        // zoomIn: `50% { opacity: 1 }` — the fade completes halfway through while the scale keeps easing.
        transition.opacity = { ...base, duration: duration / 2 };
    }
    return { target, transition };
}

/**
 * Elementor card-row pattern used across the live site: first column slides in from the left, last column from
 * the right, the ones in between fade up.
 */
export function rowEntrance(index: number, columns: number): EntranceAnimation {
    const column = index % columns;
    if (column === 0) return 'fadeInLeft';
    if (column === columns - 1) return 'fadeInRight';
    return 'fadeInUp';
}

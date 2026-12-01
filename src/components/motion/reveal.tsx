'use client';

import { type ReactNode, useRef } from 'react';

import { m, useInView, useReducedMotion } from 'framer-motion';

import { ENTRANCE_DURATION, type EntranceAnimation, type EntranceSpeed, entranceKeyframes } from './entrance';

const TAGS = {
    div: m.div,
    section: m.section,
    header: m.header,
    article: m.article,
    figure: m.figure,
    ul: m.ul,
    ol: m.ol,
    li: m.li,
    dl: m.dl,
    p: m.p,
    span: m.span
} as const;

export type RevealTag = keyof typeof TAGS;

export interface RevealProps {
    children?: ReactNode;
    /** Elementor animation name (default `fadeInUp`). */
    animation?: EntranceAnimation;
    /** Seconds before the animation starts once in view (Elementor `animation_delay` / 1000). */
    delay?: number;
    /** Elementor speed preset, or an explicit duration in seconds. */
    duration?: EntranceSpeed | number;
    /** Element rendered (default `div`) — lets the wrapper *be* the existing element instead of adding DOM. */
    as?: RevealTag;
    className?: string;
    id?: string;
}

/**
 * Elementor-style entrance on scroll into view (once). Children stay server-rendered; before the reveal the element
 * is only `opacity: 0` (no transform), so layout never shifts. Reduced motion → shown immediately.
 */
export function Reveal({
    children,
    animation = 'fadeInUp',
    delay = 0,
    duration = 'normal',
    as = 'div',
    className,
    id
}: RevealProps) {
    const ref = useRef<HTMLElement | null>(null);
    const inView = useInView(ref, { once: true });
    const reduceMotion = useReducedMotion();
    const seconds = typeof duration === 'number' ? duration : ENTRANCE_DURATION[duration];
    const { target, transition } = entranceKeyframes(animation, seconds, delay);
    const Component = TAGS[as];

    return (
        <Component
            ref={(node: HTMLElement | null) => {
                ref.current = node;
            }}
            id={id}
            className={className}
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : inView ? target : { opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : transition}>
            {children}
        </Component>
    );
}

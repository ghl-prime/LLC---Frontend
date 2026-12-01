'use client';

import { type ReactNode, useRef } from 'react';

import { m, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

interface MarqueeProps {
    /** One copy of the row's items (e.g. `<li>`s); the component renders it twice for a seamless loop. */
    children: ReactNode;
    /** Seconds for one full copy to scroll past. */
    duration: number;
    direction?: 'left' | 'right';
    /** Pause while hovered (Elementor carousel `pause_on_hover`). */
    pauseOnHover?: boolean;
    /** Classes for the outer moving track. */
    className?: string;
    /** Hide the whole ticker from assistive tech (purely decorative rows). */
    decorative?: boolean;
    /** Classes for each copy of the list — give it the item gap *and* a trailing gap so both copies match. */
    listClassName?: string;
}

/**
 * Continuous linear ticker (Elementor carousel with `autoplay_speed: 0`): two identical lists translated by -50%
 * per `duration`, so the loop is seamless. Reduced motion renders it static.
 */
export function Marquee({
    children,
    duration,
    direction = 'left',
    pauseOnHover = true,
    decorative = false,
    className,
    listClassName
}: MarqueeProps) {
    const reduceMotion = useReducedMotion();
    const progress = useMotionValue(0);
    const paused = useRef(false);
    const x = useTransform(progress, (value) => `${direction === 'left' ? -value : value - 50}%`);

    useAnimationFrame((_, delta) => {
        if (reduceMotion || paused.current) return;
        progress.set((progress.get() + (delta / (duration * 1000)) * 50) % 50);
    });

    const setPaused = (value: boolean) => {
        if (pauseOnHover) paused.current = value;
    };

    return (
        <m.div
            className={['flex w-max', className].filter(Boolean).join(' ')}
            style={{ x }}
            aria-hidden={decorative || undefined}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}>
            <ul className={listClassName}>{children}</ul>
            <ul className={listClassName} aria-hidden='true'>
                {children}
            </ul>
        </m.div>
    );
}

'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

import { m, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

import { ENTRANCE_VIEWPORT } from './entrance';
import { tween } from './tween';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface ProgressFillProps {
    /** 0–100, exposed as `aria-valuenow` and shown as `NN%` inside the bar. */
    value: number;
    label: string;
    /** Track classes (`overflow-hidden` is added so the bar can slide in from the left). */
    className?: string;
    /** Bar classes, including its final width (e.g. `w-[95%]`). */
    barClassName?: string;
    /** Milliseconds (default 1600). */
    duration?: number;
    /** Milliseconds to wait after entering the view (stagger several bars). */
    delay?: number;
}

/**
 * Progress bar that fills from 0 when the track scrolls into view, its `NN%` label counting up in sync. The fill is
 * a translateX slide inside the clipped track (transform only, no layout animation). The final state is
 * server-rendered for no-JS; reduced motion keeps it static.
 */
export function ProgressFill({ value, label, className, barClassName, duration = 1600, delay = 0 }: ProgressFillProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);
    const inView = useInView(trackRef, { once: true, ...ENTRANCE_VIEWPORT });
    const reduceMotion = useReducedMotion();
    const progress = useMotionValue(1);
    const x = useTransform(progress, (p) => `${(p - 1) * 100}%`);

    // Layout effect: the reset to 0 lands before the first paint after hydration (no flash of a full bar).
    useIsomorphicLayoutEffect(() => {
        const render = (p: number) => {
            progress.set(p);
            if (labelRef.current) labelRef.current.textContent = `${Math.round(value * p)}%`;
        };
        if (reduceMotion) {
            render(1);
            return;
        }
        if (!inView) {
            render(0);
            return;
        }
        return tween(duration, render, delay);
    }, [inView, reduceMotion, value, duration, delay, progress]);

    return (
        <div
            ref={trackRef}
            className={['overflow-hidden', className].filter(Boolean).join(' ')}
            role='progressbar'
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}>
            <m.div className={barClassName} style={{ x }}>
                <span ref={labelRef}>{value}%</span>
            </m.div>
        </div>
    );
}

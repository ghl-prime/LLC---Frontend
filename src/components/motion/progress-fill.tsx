'use client';

import { type ReactNode, useRef } from 'react';

import { m, useInView, useReducedMotion } from 'framer-motion';

import { CSS_EASE_IN_OUT } from './entrance';

interface ProgressFillProps {
    /** 0–100, exposed as `aria-valuenow`. */
    value: number;
    label: string;
    /** Track classes (`overflow-hidden` is added so the bar can slide in from the left). */
    className?: string;
    /** Bar classes, including its final width (e.g. `w-[95%]`). */
    barClassName?: string;
    /** Bar content, e.g. the `95%` label riding at the bar's end. */
    children?: ReactNode;
    /** Seconds (Elementor progress bar: `transition: width 1s ease-in-out`). */
    duration?: number;
}

/**
 * Elementor progress bar: the bar fills to its value when the track scrolls into view. Uses a translateX slide
 * inside the clipped track (transform only, no width/layout animation); reduced motion shows it filled.
 */
export function ProgressFill({ value, label, className, barClassName, children, duration = 1 }: ProgressFillProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true });
    const reduceMotion = useReducedMotion();

    return (
        <div
            ref={ref}
            className={['overflow-hidden', className].filter(Boolean).join(' ')}
            role='progressbar'
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}>
            <m.div
                className={barClassName}
                initial={{ x: '-100%' }}
                animate={{ x: reduceMotion || inView ? '0%' : '-100%' }}
                transition={reduceMotion ? { duration: 0 } : { duration, ease: CSS_EASE_IN_OUT }}>
                {children}
            </m.div>
        </div>
    );
}

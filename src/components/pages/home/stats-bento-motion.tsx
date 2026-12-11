'use client';

import type { ReactNode } from 'react';

import { m, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Card entrance for the LLC in Numbers bento: rises and fades in once, staggered by `delay` (seconds). */
export function RiseIn({
    children,
    delay = 0,
    className
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    const reduceMotion = useReducedMotion();
    return (
        <m.div
            className={className}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay, ease: EASE }}>
            {children}
        </m.div>
    );
}

/** Thin bar that grows from the left to `percent` when it scrolls into view. */
export function GrowBar({
    percent,
    delay = 0,
    barClassName,
    trackClassName = 'bg-navy/10'
}: {
    percent: number;
    delay?: number;
    barClassName: string;
    trackClassName?: string;
}) {
    const reduceMotion = useReducedMotion();
    return (
        <span aria-hidden='true' className={`block h-1.5 overflow-hidden rounded-full ${trackClassName}`}>
            <m.span
                className={`block h-full origin-left rounded-full ${barClassName}`}
                style={{ width: `${percent}%` }}
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay, ease: EASE }}
            />
        </span>
    );
}

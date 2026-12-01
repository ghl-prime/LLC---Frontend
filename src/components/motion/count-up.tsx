'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

import { useInView, useReducedMotion } from 'framer-motion';

import { ENTRANCE_VIEWPORT } from './entrance';
import { tween } from './tween';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface ParsedValue {
    prefix: string;
    number: number;
    suffix: string;
    decimals: number;
    grouped: boolean;
}

/** Splits a display value such as `1,000+`, `98%` or `£2.5k` into prefix / number / suffix. */
export function parseValue(value: string): ParsedValue | null {
    const match = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value);
    if (!match) return null;
    const [, prefix = '', digits = '0', suffix = ''] = match;
    const decimals = digits.includes('.') ? (digits.split('.')[1]?.length ?? 0) : 0;
    return { prefix, number: Number(digits.replace(/,/g, '')), suffix, decimals, grouped: digits.includes(',') };
}

/** Formats `current` with the same prefix/suffix, decimals and thousands separators as the original value. */
export function formatValue(parsed: ParsedValue, current: number): string {
    const number = current.toLocaleString('en-GB', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.grouped
    });
    return `${parsed.prefix}${number}${parsed.suffix}`;
}

interface CountUpProps {
    /** Final display value, e.g. `1,000+`; it is what the server renders. */
    value: string | number;
    /** Milliseconds (default 1800). */
    duration?: number;
    /** Milliseconds to wait after entering the view. */
    delay?: number;
    className?: string;
}

/**
 * Counts from 0 to the value when scrolled into view, keeping its formatting (`1,000+`, `98%`). The final value is
 * server-rendered (SEO/no-JS) and exposed to assistive tech; reduced motion keeps it static. Pair with
 * `tabular-nums` so the width doesn't jitter.
 */
export function CountUp({ value, duration = 1800, delay = 0, className }: CountUpProps) {
    const text = String(value);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, ...ENTRANCE_VIEWPORT });
    const reduceMotion = useReducedMotion();

    // Before paint on hydration: show the starting value.
    useIsomorphicLayoutEffect(() => {
        const parsed = parseValue(text);
        if (ref.current && parsed && !reduceMotion) ref.current.textContent = formatValue(parsed, 0);
        // Mount only — the count itself is driven by the in-view effect below.
    }, []);

    useEffect(() => {
        const node = ref.current;
        const parsed = parseValue(text);
        if (!node || !parsed) return;
        if (reduceMotion) {
            node.textContent = text;
            return;
        }
        if (!inView) return;
        return tween(
            duration,
            (eased) => {
                node.textContent = eased < 1 ? formatValue(parsed, parsed.number * eased) : text;
            },
            delay
        );
    }, [inView, reduceMotion, text, duration, delay]);

    return (
        <span className={className}>
            <span className='sr-only'>{text}</span>
            <span ref={ref} aria-hidden='true'>
                {text}
            </span>
        </span>
    );
}

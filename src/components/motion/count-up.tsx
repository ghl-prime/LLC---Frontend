'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

import { useInView, useReducedMotion } from 'framer-motion';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface ParsedValue {
    prefix: string;
    number: number;
    suffix: string;
    decimals: number;
    grouped: boolean;
}

/** Splits a display value such as `1,000+`, `98%` or `£2.5k` into prefix / number / suffix. */
function parseValue(value: string): ParsedValue | null {
    const match = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value);
    if (!match) return null;
    const [, prefix = '', digits = '0', suffix = ''] = match;
    const decimals = digits.includes('.') ? (digits.split('.')[1]?.length ?? 0) : 0;
    return { prefix, number: Number(digits.replace(/,/g, '')), suffix, decimals, grouped: digits.includes(',') };
}

function format(parsed: ParsedValue, current: number): string {
    const number = current.toLocaleString('en-GB', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.grouped
    });
    return `${parsed.prefix}${number}${parsed.suffix}`;
}

/** jQuery "swing" easing — what Elementor's counter widget (jquery-numerator) uses. */
const swing = (progress: number) => 0.5 - Math.cos(progress * Math.PI) / 2;

interface CountUpProps {
    /** Final display value, e.g. `1,000+`; it is what the server renders. */
    value: string;
    /** Milliseconds (Elementor counter default 2000). */
    duration?: number;
    className?: string;
}

/**
 * Elementor counter: counts from 0 to the value when scrolled into view, keeping its formatting. The final value is
 * server-rendered (SEO/no-JS); reduced motion keeps it static.
 */
export function CountUp({ value, duration = 2000, className }: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const reduceMotion = useReducedMotion();
    const parsed = parseValue(value);

    // Before paint on hydration: show the starting value (Elementor renders 0 until the counter runs).
    useIsomorphicLayoutEffect(() => {
        if (!ref.current || !parsed || reduceMotion) return;
        ref.current.textContent = format(parsed, 0);
        // Only on mount — the count itself is driven by the in-view effect below.
    }, []);

    useEffect(() => {
        const node = ref.current;
        if (!node || !parsed) return;
        if (reduceMotion) {
            node.textContent = value;
            return;
        }
        if (!inView) return;
        let frame = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            node.textContent = progress < 1 ? format(parsed, parsed.number * swing(progress)) : value;
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
        // `parsed` is derived from `value`.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView, reduceMotion, value, duration]);

    return (
        <span ref={ref} className={className}>
            {value}
        </span>
    );
}

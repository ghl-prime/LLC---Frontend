'use client';

import type { ReactNode } from 'react';

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

/** Root motion context: lazy-loads the small `domAnimation` feature set and honours `prefers-reduced-motion`. */
export function MotionProvider({ children }: { children: ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion='user'>{children}</MotionConfig>
        </LazyMotion>
    );
}

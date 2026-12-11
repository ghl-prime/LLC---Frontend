import type { ReactNode } from 'react';

import type { EntranceAnimation, EntranceSpeed } from './entrance';

export type RevealTag = 'div' | 'section' | 'header' | 'article' | 'figure' | 'ul' | 'ol' | 'li' | 'dl' | 'p' | 'span';

export interface RevealProps {
    children?: ReactNode;
    /** Ignored: kept so existing callers compile. */
    animation?: EntranceAnimation;
    /** Ignored: kept so existing callers compile. */
    delay?: number;
    /** Ignored: kept so existing callers compile. */
    duration?: EntranceSpeed | number;
    /** Ignored: kept so existing callers compile. */
    distance?: number;
    /** Element rendered (default `div`). */
    as?: RevealTag;
    className?: string;
    id?: string;
}

/**
 * Formerly a scroll-triggered entrance animation. AGENTS.md rule 4 bans scroll-reveal on sections, so this now
 * renders its element statically (content is visible immediately, no layout or opacity change). The animation
 * props are accepted and ignored; remove `Reveal` wrappers when a section is next redesigned.
 */
export function Reveal({ children, as: Tag = 'div', className, id }: RevealProps) {
    return (
        <Tag id={id} className={className}>
            {children}
        </Tag>
    );
}

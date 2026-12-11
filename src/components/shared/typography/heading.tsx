import type { ElementType, HTMLAttributes } from 'react';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const headingVariants = cva('', {
    variants: {
        variant: {
            hero: 'type-hero',
            'hero-sm': 'type-hero-sm',
            subtitle: 'type-subtitle',
            display: 'type-display',
            h1: 'type-h1',
            h2: 'type-h2',
            'h2-sm': 'type-h2-sm',
            'h2-alt': 'type-h2-alt',
            /** headline-md on mobile → headline-lg from md (Home intro band, Services intro). */
            'h2-responsive': 'type-h3 md:type-h2',
            h3: 'type-h3',
            h4: 'type-h4',
            'h4-alt': 'type-h4-alt',
            h5: 'type-h5'
        },
        tone: {
            navy: 'text-navy',
            ink: 'text-ink',
            white: 'text-white',
            /* Kept for callers; renders crimson because coral text fails on light backgrounds (2.85:1). */
            coral: 'text-crimson'
        },
        balance: {
            true: 'text-balance',
            false: ''
        }
    },
    defaultVariants: {
        variant: 'h2',
        tone: 'navy',
        balance: false
    }
});

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
    as?: HeadingTag;
}

export function Heading({ as = 'h2', variant, tone, balance, className, ...props }: HeadingProps) {
    const Tag: ElementType = as;
    return <Tag className={cn(headingVariants({ variant, tone, balance }), className)} {...props} />;
}

export { headingVariants };

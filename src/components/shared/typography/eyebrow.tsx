import type { ComponentProps } from 'react';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * Section eyebrow. The export uses two sizes: `label-md` (13px) on Home and `label-sm` (12px) on sub-pages.
 */
const eyebrowVariants = cva('', {
    variants: {
        size: {
            md: 'type-eyebrow',
            sm: 'type-body font-medium'
        },
        tone: {
            coral: 'text-coral',
            link: 'text-link'
        }
    },
    defaultVariants: {
        size: 'md',
        tone: 'coral'
    }
});

export interface EyebrowProps extends Omit<ComponentProps<'p'>, 'ref'>, VariantProps<typeof eyebrowVariants> {
    as?: 'p' | 'span';
}

export function Eyebrow({ as: Tag = 'p', size, tone, className, ...props }: EyebrowProps) {
    return <Tag className={cn(eyebrowVariants({ size, tone }), className)} {...props} />;
}

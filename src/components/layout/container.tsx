import type { ComponentProps } from 'react';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * Centered page container with the export's 24px page margin.
 * `wide` = 1200px (Home), `site` = 1040px (all sub-pages), the rest are the narrower bands used by
 * specific sections.
 */
const containerVariants = cva('mx-auto w-full px-5', {
    variants: {
        size: {
            wide: 'max-w-wide',
            site: 'max-w-site',
            narrow: 'max-w-narrow',
            faq: 'max-w-faq',
            banner: 'max-w-banner',
            intro: 'max-w-intro',
            cta: 'max-w-cta'
        }
    },
    defaultVariants: {
        size: 'site'
    }
});

export type ContainerSize = NonNullable<VariantProps<typeof containerVariants>['size']>;

export interface ContainerProps extends ComponentProps<'div'>, VariantProps<typeof containerVariants> {}

export function Container({ size, className, ...props }: ContainerProps) {
    return <div className={cn(containerVariants({ size }), className)} {...props} />;
}

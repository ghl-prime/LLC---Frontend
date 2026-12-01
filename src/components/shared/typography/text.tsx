import type { ElementType, HTMLAttributes } from 'react';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const textVariants = cva('', {
    variants: {
        variant: {
            'lead-lg': 'type-lead-lg',
            lead: 'type-lead',
            body: 'type-body',
            'body-alt': 'type-body-alt',
            small: 'type-small',
            label: 'type-label',
            nav: 'type-nav',
            button: 'type-button',
            mono: 'type-mono',
            pill: 'type-pill'
        },
        tone: {
            muted: 'text-ink-muted',
            ink: 'text-ink',
            text: 'text-text',
            link: 'text-link',
            footer: 'text-footer-text',
            navy: 'text-navy',
            coral: 'text-coral',
            white: 'text-white',
            'white-soft': 'text-white/90',
            'white-muted': 'text-white/85',
            'white-faint': 'text-white/80',
            inherit: ''
        },
        pretty: {
            true: 'text-pretty',
            false: ''
        }
    },
    defaultVariants: {
        variant: 'body',
        tone: 'muted',
        pretty: false
    }
});

type TextTag = 'p' | 'span' | 'div' | 'li' | 'small' | 'strong' | 'time';

export interface TextProps extends HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
    as?: TextTag;
}

export function Text({ as = 'p', variant, tone, pretty, className, ...props }: TextProps) {
    const Tag: ElementType = as;
    return <Tag className={cn(textVariants({ variant, tone, pretty }), className)} {...props} />;
}

export { textVariants };

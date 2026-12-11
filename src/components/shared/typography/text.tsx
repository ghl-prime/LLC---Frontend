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
            /* Kept for callers; renders crimson because coral text fails on light backgrounds (2.85:1). */
            coral: 'text-crimson',
            white: 'text-white',
            /* Muted text on navy: one solid token instead of opacity (AGENTS.md rule 5). Old names kept for callers. */
            'on-dark': 'text-on-dark-muted',
            'white-soft': 'text-on-dark-muted',
            'white-muted': 'text-on-dark-muted',
            'white-faint': 'text-on-dark-muted',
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

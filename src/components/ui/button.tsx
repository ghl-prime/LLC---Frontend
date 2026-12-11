import type { ComponentProps } from 'react';

import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * Brand button. Variants map 1:1 to the button treatments found in the export:
 * - `primary`        white on coral (2.85:1, client request), hover crimson on white (6.76:1); light and dark backgrounds (btn-primary)
 * - `secondary`      white on navy (12.17:1), hover navy on white with navy border; fill rises from the bottom
 * - `outlineNavy`    navy text + border on clear bg, hover white on navy; fill opens from the centre (light sections)
 * - `outlineOnDark`  white text + border on dark sections, hover navy on white; same centre-out fill
 * - `primaryOnDark` navy on white (12.17:1), hover navy-soft; navy / navy-dark backgrounds
 * Hover changes the background only (AGENTS.md rule 4). One radius for every size: rounded-control.
 * - `outline`        white with hairline border (secondary actions, e.g. "Call …")
 * - `soft`           soft-surface chip button ("Write a review")
 * - `navy`           navy → navy-dark (search submit)
 */
const buttonVariants = cva(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-control whitespace-nowrap transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                primary: 'btn-premium btn-primary',
                secondary: 'btn-premium btn-secondary',
                outlineNavy: 'btn-premium btn-outline-navy',
                outlineOnDark: 'btn-premium btn-outline-light',
                primaryOnDark:'btn-premium bg-surface text-navy hover:bg-navy-soft',
                outline: 'border border-line bg-surface text-navy hover:bg-surface-strong',
                soft: 'border border-line bg-surface-soft text-ink hover:bg-surface-strong',
                navy: 'bg-navy text-white hover:bg-navy-dark',
                ghost: 'text-ink-muted hover:bg-navy-soft hover:text-navy',
                danger: 'bg-crimson text-white hover:bg-crimson-dark',
                dangerSoft: 'border border-crimson/30 bg-crimson-soft text-crimson hover:bg-crimson/15'
            },
            size: {
                xs: 'px-4 py-1 type-label',
                sm: 'px-4 py-1 type-nav',
                md: 'px-6 py-2 type-nav',
                lg: 'px-6 py-2 type-button',
                wide: 'px-8 py-2 type-nav',
                icon: 'size-10 rounded-full',
                /** Live-site CTA: 44px tall, 8px radius, SF Pro 16/500, 24px side padding. */
                /** Dashboard controls: 36px tall, compact text. */
                dash: 'h-9 gap-1.5 px-3.5 font-body text-sm font-medium',
                dashIcon: 'size-9 rounded-control',
                cta: 'h-11 gap-1.5 px-6 type-button'
            }
        },
        defaultVariants: {
            variant: 'primary',
            size: 'lg'
        }
    }
);

export interface ButtonProps extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
    const Comp = asChild ? Slot : 'button';
    return (
        <Comp
            data-slot='button'
            className={cn(buttonVariants({ variant, size }), className)}
            {...(asChild ? {} : { type: type ?? 'button' })}
            {...props}
        />
    );
}

export { Button, buttonVariants };

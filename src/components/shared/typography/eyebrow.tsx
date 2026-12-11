import type { ComponentProps, ReactNode } from 'react';

import Image from 'next/image';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * Small plain label above a heading. Never coral (fails on light backgrounds), never a pill with an icon
 * (AGENTS.md rules 2 and 6). Tones: `muted` on light (5.66:1 on white), `onDark` on navy (8.62:1).
 */
const eyebrowVariants = cva('', {
    variants: {
        size: {
            md: 'type-body font-medium',
            sm: 'type-small font-medium'
        },
        tone: {
            muted: 'text-ink-muted',
            navy: 'text-navy',
            onDark: 'text-on-dark-muted',
            link: 'text-link'
        }
    },
    defaultVariants: {
        size: 'md',
        tone: 'muted'
    }
});

export interface EyebrowProps extends Omit<ComponentProps<'p'>, 'ref'>, VariantProps<typeof eyebrowVariants> {
    as?: 'p' | 'span';
}

export function Eyebrow({ as: Tag = 'p', size, tone, className, ...props }: EyebrowProps) {
    return <Tag className={cn(eyebrowVariants({ size, tone }), className)} {...props} />;
}

export interface EyebrowPillProps {
    /** Small icon before the label (crimson, 16px). Use either `icon` or `badge`. */
    icon?: ReactNode;
    /** Short fact shown in the crimson chip (real data only, e.g. "10 subjects", "4.9"). */
    badge?: ReactNode;
    children: ReactNode;
    className?: string;
}

/**
 * Split pill eyebrow from the Stitch references: a crimson chip with one real fact, then the section label.
 * Requested by the user as an exception to the "no eyebrow pills" rule (AGENTS.md rule 6), so it is the only pill
 * style. Colours: white on crimson 6.76:1, navy on white 12.17:1, crimson icon on white 6.76:1 (coral would be
 * 2.85, so the site's old coral icon becomes crimson). No blur, no pulse.
 */
/** The LLC Union Jack crest, sized for EyebrowPill's icon slot (used on every home eyebrow). */
export function LlcCrest() {
    return (
        <Image
            src='/images/brand/llc-union-jack-crest.png'
            alt=''
            width={16}
            height={24}
            sizes='16px'
            className='h-6 w-4 rounded-xs object-cover'
        />
    );
}

export function EyebrowPill({ icon, badge, children, className }: EyebrowPillProps) {
    return (
        <p
            className={cn(
                'inline-flex w-fit items-center gap-2 rounded-md border border-line bg-surface py-1.5 pr-3.5 pl-1.5 text-left text-[13px] leading-5 font-semibold text-navy sm:text-[15px] sm:leading-6',
                !badge && 'pl-3.5',
                badge && icon && 'pl-3',
                className
            )}>
            {icon ? (
                <span aria-hidden='true' className='shrink-0 text-crimson [&_svg]:size-4'>
                    {icon}
                </span>
            ) : null}
            {badge ? (
                <span className='inline-flex shrink-0 items-center gap-1 rounded-sm bg-crimson px-2 py-0.5 text-[13px] leading-5 text-white tabular-nums'>
                    {badge}
                </span>
            ) : null}
            {children}
        </p>
    );
}

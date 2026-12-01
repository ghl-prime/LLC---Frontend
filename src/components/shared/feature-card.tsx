import { type VariantProps, cva } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';

import { Heading, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';

const cardVariants = cva('flex border', {
    variants: {
        layout: {
            /** Icon left, text right (Home About tiles, Medical "Who is this for", Progression). */
            inline: 'items-start gap-2',
            /** Icon on top (About approach, Services documents, Medical "Why choose"). */
            stacked: 'flex-col gap-2',
            /** Icon + title on one row, description below (Home key services). */
            row: 'flex-col gap-2'
        },
        surface: {
            soft: 'border-line bg-surface-soft',
            white: 'border-line bg-surface',
            navy: 'border-navy bg-navy text-white'
        },
        radius: { md: 'rounded-md', xl: 'rounded-xl' },
        padding: { md: 'p-4', lg: 'p-6' },
        tight: { true: 'gap-1', false: '' }
    },
    defaultVariants: { layout: 'stacked', surface: 'soft', radius: 'md', padding: 'md', tight: false }
});

const iconSizes = { sm: 'size-5', md: 'size-[22px]', lg: 'size-6', xl: 'size-8' } as const;

export interface FeatureCardProps extends VariantProps<typeof cardVariants> {
    icon: LucideIcon;
    title: string;
    description: string;
    iconSize?: keyof typeof iconSizes;
    /** `h5` = 14px title used where the export forces a single-line title (`text-label-lg`). */
    titleVariant?: 'h4' | 'h5';
    headingLevel?: 'h3' | 'h4';
    className?: string;
}

export function FeatureCard({
    icon: Icon,
    title,
    description,
    layout,
    surface,
    radius,
    padding,
    tight,
    iconSize = 'md',
    titleVariant = 'h4',
    headingLevel = 'h3',
    className
}: FeatureCardProps) {
    const onNavy = surface === 'navy';
    const icon = (
        <Icon
            className={cn(
                iconSizes[iconSize],
                'shrink-0',
                onNavy ? 'text-white' : 'text-navy',
                layout === 'inline' && 'mt-0.5'
            )}
            aria-hidden='true'
        />
    );
    const heading = (
        <Heading as={headingLevel} variant={titleVariant} tone={onNavy ? 'white' : 'navy'}>
            {title}
        </Heading>
    );
    const text = (
        <Text variant='small' tone={onNavy ? 'white-muted' : 'muted'}>
            {description}
        </Text>
    );

    return (
        <div className={cn(cardVariants({ layout, surface, radius, padding, tight }), 'h-full', className)}>
            {layout === 'inline' ? (
                <>
                    {icon}
                    <div className='flex flex-col gap-1'>
                        {heading}
                        {text}
                    </div>
                </>
            ) : layout === 'row' ? (
                <>
                    <div className='flex items-center gap-2'>
                        {icon}
                        {heading}
                    </div>
                    {text}
                </>
            ) : (
                <>
                    {icon}
                    {heading}
                    {text}
                </>
            )}
        </div>
    );
}

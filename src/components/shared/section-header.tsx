import type { ReactNode } from 'react';

import { Eyebrow, EyebrowPill, Heading, LlcCrest, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';

interface SectionHeaderBaseProps {
    eyebrow?: string;
    title: ReactNode;
    description?: ReactNode;
    /** Eyebrow scale: `md` on Home, `sm` on sub-pages. */
    eyebrowSize?: 'md' | 'sm';
    /** Render the eyebrow as the Home page crest pill. */
    eyebrowPill?: boolean;
    titleAs?: 'h1' | 'h2' | 'h3';
    className?: string;
}

interface CenteredSectionHeaderProps extends SectionHeaderBaseProps {
    layout?: 'center';
    /** Max width of the centred block. */
    width?: 'md' | 'xl' | '2xl';
    /** Description type role (`body` = 14px, `small` = 12px, `lead` = 16px). */
    descriptionVariant?: 'lead' | 'body' | 'small';
    titleSpacing?: 'xs' | 'sm';
}

interface SplitSectionHeaderProps extends SectionHeaderBaseProps {
    layout: 'split';
    /** Breakpoint at which the header splits into two columns (`lg` on About/Blog, `md` on Medical Foundation). */
    splitAt?: 'md' | 'lg';
    /** Bottom margin before the section body. */
    spacing?: 'lg' | 'xl';
}

export type SectionHeaderProps = CenteredSectionHeaderProps | SplitSectionHeaderProps;

const centeredWidth = { md: 'max-w-md', xl: 'max-w-xl', '2xl': 'max-w-2xl' } as const;

/**
 * The two section-intro patterns used across the export:
 * - **center**: eyebrow / title / optional description, centred, `mb-8`.
 * - **split**: eyebrow + title in the left half, description in the right half, bottom-aligned.
 */
export function SectionHeader(props: SectionHeaderProps) {
    const { eyebrow, title, description, eyebrowSize = 'sm', eyebrowPill = false, titleAs = 'h2', className } = props;
    const eyebrowNode = eyebrowPill ? (
        <EyebrowPill icon={<LlcCrest />} className='mb-4'>
            {eyebrow}
        </EyebrowPill>
    ) : (
        <Eyebrow size={eyebrowSize} className='mb-1'>
            {eyebrow}
        </Eyebrow>
    );

    if (props.layout === 'split') {
        const splitAt = props.splitAt ?? 'lg';
        return (
            <div
                className={cn(
                    'grid grid-cols-1 items-end gap-6',
                    splitAt === 'lg' ? 'lg:grid-cols-12' : 'md:grid-cols-12',
                    props.spacing === 'lg' ? 'mb-6' : 'mb-8',
                    className
                )}>
                <div className={splitAt === 'lg' ? 'lg:col-span-6' : 'md:col-span-6'}>
                    {eyebrow ? eyebrowNode : null}
                    <Heading as={titleAs} variant='h2' balance>
                        {title}
                    </Heading>
                </div>
                {description ? (
                    <div className={splitAt === 'lg' ? 'lg:col-span-6' : 'md:col-span-6'}>
                        <Text variant='body'>{description}</Text>
                    </div>
                ) : null}
            </div>
        );
    }

    const { width = 'xl', descriptionVariant = 'small', titleSpacing = 'xs' } = props;
    return (
        <div className={cn('mx-auto mb-8 text-center', centeredWidth[width], className)}>
            {eyebrow ? eyebrowNode : null}
            <Heading
                as={titleAs}
                variant='h2'
                balance
                className={description ? (titleSpacing === 'sm' ? 'mb-2' : 'mb-1') : undefined}>
                {title}
            </Heading>
            {description ? (
                <Text variant={descriptionVariant} pretty>
                    {description}
                </Text>
            ) : null}
        </div>
    );
}

import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';

interface SectionIntroProps {
    eyebrow?: string;
    title: string;
    description?: string;
    /** `center` – stacked & centred; `split` – heading left, lead paragraph right (from lg). */
    layout?: 'center' | 'split';
    /** `display` = SF 36 (overview), `h2` = SF 34 (every other section). */
    titleVariant?: 'display' | 'h2';
    tone?: 'navy' | 'white';
    className?: string;
    titleClassName?: string;
    descriptionClassName?: string;
}

/** Live IFY section header: SF 16 coral eyebrow · SF 34/600 navy heading · SF 20/34 grey lead. */
export function SectionIntro({
    eyebrow,
    title,
    description,
    layout = 'center',
    titleVariant = 'h2',
    tone = 'navy',
    className,
    titleClassName,
    descriptionClassName
}: SectionIntroProps) {
    const centered = layout === 'center';
    const onDark = tone === 'white';

    return (
        <div className={cn(centered ? 'text-center' : 'grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-10', className)}>
            <div>
                {eyebrow ? (
                    <Reveal>
                        <IntroEyebrow>{eyebrow}</IntroEyebrow>
                    </Reveal>
                ) : null}
                <Reveal delay={stagger(1)}>
                    <Heading
                        variant={titleVariant}
                        className={cn(onDark ? 'text-white' : 'text-navy-dark', titleClassName)}>
                        {title}
                    </Heading>
                </Reveal>
            </div>
            {description ? (
                <Reveal delay={stagger(2)}>
                    <Text
                        variant='lead'
                        tone={onDark ? 'inherit' : 'muted'}
                        pretty
                        className={cn(
                            'lg:leading-[34px]',
                            centered && 'mx-auto mt-[17px]',
                            onDark && 'text-surface-strong',
                            descriptionClassName
                        )}>
                        {description}
                    </Text>
                </Reveal>
            ) : null}
        </div>
    );
}

/** SF Pro 16/400 coral, 0.5px tracking (the live page's section kicker). */
export function IntroEyebrow({ children, className }: { children: string; className?: string }) {
    return (
        <Text tone='coral' className={cn('mb-2.5 leading-4 tracking-[0.5px]', className)}>
            {children}
        </Text>
    );
}

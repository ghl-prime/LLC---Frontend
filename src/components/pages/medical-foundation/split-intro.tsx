import { Heading, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';

interface SplitIntroProps {
    eyebrow: string;
    title: string;
    description: string;
    className?: string;
}

/** Live section intro: eyebrow + heading on the left, lead paragraph vertically centred on the right (540 / 540). */
export function SplitIntro({ eyebrow, title, description, className }: SplitIntroProps) {
    return (
        <div className={cn('grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-center lg:gap-[60px] lg:px-2.5', className)}>
            <div>
                <Text as='span' variant='body' tone='coral' className='block leading-none tracking-[0.5px]'>
                    {eyebrow}
                </Text>
                <Heading variant='h2' className='mt-2.5'>
                    {title}
                </Heading>
            </div>
            <Text variant='lead' pretty>
                {description}
            </Text>
        </div>
    );
}

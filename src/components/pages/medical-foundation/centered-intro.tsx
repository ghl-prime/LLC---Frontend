import { Heading, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';

interface CenteredIntroProps {
    eyebrow: string;
    title: string;
    description: string;
    /** Width classes for the heading / paragraph, so they wrap exactly like the live page. */
    titleClassName?: string;
    descriptionClassName?: string;
}

/** Live centred section intro: eyebrow, heading and lead paragraph. */
export function CenteredIntro({
    eyebrow,
    title,
    description,
    titleClassName,
    descriptionClassName
}: CenteredIntroProps) {
    return (
        <div className='text-center'>
            <Text as='span' variant='body' tone='coral' className='block leading-none tracking-[0.5px]'>
                {eyebrow}
            </Text>
            <Heading variant='h2' balance className={cn('mx-auto mt-2.5', titleClassName)}>
                {title}
            </Heading>
            <Text variant='lead' className={cn('mx-auto mt-5', descriptionClassName)}>
                {description}
            </Text>
        </div>
    );
}

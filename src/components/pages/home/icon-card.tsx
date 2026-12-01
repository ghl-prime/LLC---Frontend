import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { cn } from '@/lib/utils';
import type { IconCard as IconCardData } from '@/types';

/** Grey (#F2F2F2) 12px-radius card with a navy line icon beside an SF Pro 20/600 navy title (Home "About" block). */
export function IconCard({ card, className }: { card: IconCardData; className?: string }) {
    return (
        <div className={cn('rounded-xl bg-surface-soft p-4', className)}>
            <div className='flex items-start gap-[15px]'>
                <IconImage src={card.iconSrc} size={28} className='mt-0.5 size-7' />
                <Heading as='h3' variant='h4' tone='navy' className='leading-6'>
                    {card.title}
                </Heading>
            </div>
            <Text className='mt-4'>{card.description}</Text>
        </div>
    );
}

'use client';

import Image from 'next/image';

import { IconImage } from '@/components/shared/icon-image';
import type { Review } from '@/types';

import { Stars, VerifiedBadge, useTimeAgo } from '../home/reviews-slider';

/** Reviewer photo, or the initial on navy when there is none. */
export function ReviewAvatar({ review, size = 44 }: { review: Review; size?: number }) {
    if (review.avatar) {
        return (
            <Image
                src={review.avatar}
                alt=''
                width={size}
                height={size}
                sizes={`${size}px`}
                className='shrink-0 rounded-full object-cover'
                style={{ width: size, height: size }}
            />
        );
    }
    return (
        <span
            aria-hidden='true'
            style={{ width: size, height: size }}
            className='flex shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white'>
            {review.name.charAt(0).toUpperCase()}
        </span>
    );
}

/** Full-text review for the masonry wall: reviewer, time, stars, then the whole review (no clamp). */
export function ReviewCard({ review }: { review: Review }) {
    const timeAgo = useTimeAgo(review.date);
    return (
        <article className='flex break-inside-avoid flex-col gap-4 rounded-[16px] border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-navy/25 hover:shadow-[0_24px_50px_-32px_rgb(32_50_106/0.45)] sm:p-7'>
            <header className='flex items-center gap-3'>
                <ReviewAvatar review={review} />
                <div className='min-w-0 flex-1'>
                    <h3 className='flex items-center truncate font-poppins text-[15px] font-semibold text-navy'>
                        {review.name}
                        <VerifiedBadge />
                    </h3>
                    <p className='min-h-4 text-[13px] leading-4 text-ink-muted'>{timeAgo}</p>
                </div>
                <IconImage src='/images/icons/google-g.svg' size={22} className='size-[22px] shrink-0' />
            </header>
            <Stars size='sm' rating={review.rating} />
            <p className='text-[15px] leading-[1.75] text-pretty text-ink'>{review.text}</p>
        </article>
    );
}

/** Time stamp for the featured quote (client-only, like the cards). */
export function ReviewTime({ date }: { date: string }) {
    const timeAgo = useTimeAgo(date);
    return <span>{timeAgo ? `Google review, ${timeAgo}` : 'Google review'}</span>;
}

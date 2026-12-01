'use client';

import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

import { BrandGlyph } from '@/components/layout/social-icon';
import { Carousel, CarouselContent, CarouselItem, useCarouselControls } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import type { Review } from '@/types';

function Stars({ size }: { size: 'sm' | 'lg' }) {
    return (
        <span className='flex items-center text-star' role='img' aria-label='5 out of 5 stars'>
            {Array.from({ length: 5 }, (_, index) => (
                <Star
                    key={index}
                    className={cn('fill-current stroke-0', size === 'lg' ? 'size-[22px]' : 'size-[18px]')}
                    aria-hidden='true'
                />
            ))}
        </span>
    );
}

function VerifiedBadge() {
    return (
        <svg viewBox='0 0 24 24' className='ml-1.5 size-4 fill-link' aria-label='Verified' role='img'>
            <path d='M12 1l2.6 2.1 3.3-.4.9 3.2 2.9 1.7-1 3.2 1 3.2-2.9 1.7-.9 3.2-3.3-.4L12 23l-2.6-2.1-3.3.4-.9-3.2-2.9-1.7 1-3.2-1-3.2 2.9-1.7.9-3.2 3.3.4z' />
            <path d='M10.6 15.6l-3.3-3.3 1.4-1.4 1.9 1.9 4.7-4.7 1.4 1.4z' className='fill-white' />
        </svg>
    );
}

function SliderArrows() {
    const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarouselControls();
    const arrow =
        'absolute top-1/2 z-10 hidden size-[30px] -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-raised transition-opacity duration-150 disabled:opacity-0 sm:flex';
    return (
        <>
            <button
                type='button'
                aria-label='Previous review'
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                className={cn(arrow, '-left-[15px]')}>
                <ChevronLeft className='size-4' aria-hidden='true' />
            </button>
            <button
                type='button'
                aria-label='Next review'
                onClick={scrollNext}
                disabled={!canScrollNext}
                className={cn(arrow, '-right-[15px]')}>
                <ChevronRight className='size-4' aria-hidden='true' />
            </button>
        </>
    );
}

interface ReviewsSliderProps {
    reviews: ReadonlyArray<Review>;
    readMoreLabel: string;
    reviewsUrl: string;
}

/** Google review cards (#F4F4F4, 12px radius) in a slider, styled after the live site's review widget. */
export function ReviewsSlider({ reviews, readMoreLabel, reviewsUrl }: ReviewsSliderProps) {
    return (
        <Carousel opts={{ align: 'start' }} aria-label='Google reviews' className='relative'>
            <CarouselContent className='-ml-4'>
                {reviews.map((review) => (
                    <CarouselItem key={review.name} className='pl-4 sm:basis-1/2 lg:basis-1/3'>
                        <article className='flex h-[214px] flex-col rounded-xl bg-surface-review p-5'>
                            <header className='flex items-start justify-between gap-2'>
                                <div className='flex min-w-0 items-center gap-3.5'>
                                    <span
                                        className={cn(
                                            'flex size-10 shrink-0 items-center justify-center rounded-full type-review font-semibold text-white',
                                            review.avatarTone === 'coral' ? 'bg-coral' : 'bg-navy'
                                        )}
                                        aria-hidden='true'>
                                        {review.initial}
                                    </span>
                                    <div className='min-w-0'>
                                        <h3 className='truncate type-review font-semibold text-black'>{review.name}</h3>
                                        <p className='type-review text-[13px] leading-4 text-ink-muted'>
                                            {review.timeAgo}
                                        </p>
                                    </div>
                                </div>
                                <BrandGlyph glyph='google' className='size-[22px] shrink-0 text-link' />
                            </header>
                            <div className='mt-3 flex items-center'>
                                <Stars size='sm' />
                                <VerifiedBadge />
                            </div>
                            <p className='mt-2.5 line-clamp-4 type-review text-black'>{review.text}</p>
                            <a
                                href={reviewsUrl}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='mt-auto type-review text-sm text-ink-muted hover:text-ink'>
                                {readMoreLabel}
                                <span className='sr-only'> review by {review.name}</span>
                            </a>
                        </article>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <SliderArrows />
        </Carousel>
    );
}

export { Stars };

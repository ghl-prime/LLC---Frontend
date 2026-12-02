'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

import Image from 'next/image';

import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

import { IconImage } from '@/components/shared/icon-image';
import { Carousel, CarouselContent, CarouselItem, useCarouselControls } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import type { Review } from '@/types';

const AUTOPLAY_MS = 4500;

function Stars({ size, rating = 5 }: { size: 'sm' | 'lg'; rating?: number }) {
    const stars = Math.min(5, Math.max(1, Math.round(Number.isFinite(rating) ? rating : 5)));
    return (
        <span className='flex items-center text-star' role='img' aria-label={`${stars} out of 5 stars`}>
            {Array.from({ length: stars }, (_, index) => (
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

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'} ago`;

function formatTimeAgo(isoDate: string): string {
    if (!isoDate) return '';
    const days = Math.max(0, Math.floor((Date.now() - new Date(isoDate).getTime()) / 86_400_000));
    if (days < 1) return 'today';
    if (days < 7) return plural(days, 'day');
    if (days < 30) return plural(Math.round(days / 7), 'week');
    if (days < 365) return plural(Math.max(1, Math.round(days / 30)), 'month');
    return plural(Math.round(days / 365), 'year');
}

const subscribeNever = () => () => undefined;

/** "2 months ago" — empty on the server, computed in the browser (like the live widget) so it never goes stale. */
function useTimeAgo(isoDate: string): string {
    return useSyncExternalStore(
        subscribeNever,
        () => formatTimeAgo(isoDate),
        () => ''
    );
}

/** Previous / next arrows overlaid on the slider edges + looping autoplay that pauses on hover or focus. */
function SliderControls() {
    const { api, scrollPrev, scrollNext } = useCarouselControls();
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!api || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = window.setInterval(() => api.scrollNext(), AUTOPLAY_MS);
        return () => window.clearInterval(timer);
    }, [api, paused]);

    useEffect(() => {
        const root = api?.rootNode();
        if (!root) return;
        const pause = () => setPaused(true);
        const resume = () => setPaused(false);
        root.addEventListener('mouseenter', pause);
        root.addEventListener('mouseleave', resume);
        root.addEventListener('focusin', pause);
        root.addEventListener('focusout', resume);
        return () => {
            root.removeEventListener('mouseenter', pause);
            root.removeEventListener('mouseleave', resume);
            root.removeEventListener('focusin', pause);
            root.removeEventListener('focusout', resume);
        };
    }, [api]);

    const arrow =
        'absolute top-1/2 z-10 flex size-[30px] -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-raised transition-colors duration-150 hover:bg-surface-soft';
    return (
        <>
            <button type='button' aria-label='Previous review' onClick={scrollPrev} className={cn(arrow, '-left-2.5')}>
                <ChevronLeft className='size-4' aria-hidden='true' />
            </button>
            <button type='button' aria-label='Next review' onClick={scrollNext} className={cn(arrow, '-right-2.5')}>
                <ChevronRight className='size-4' aria-hidden='true' />
            </button>
        </>
    );
}

function ReviewCard({
    review,
    readMoreLabel,
    reviewsUrl
}: {
    review: Review;
    readMoreLabel: string;
    reviewsUrl: string;
}) {
    const timeAgo = useTimeAgo(review.date);
    return (
        <article className='flex h-[234px] flex-col rounded-xl bg-surface-review p-5'>
            <header className='flex items-start justify-between gap-2'>
                <div className='flex min-w-0 items-center gap-3.5'>
                    {review.avatar ? (
                        <Image
                            src={review.avatar}
                            alt=''
                            width={40}
                            height={40}
                            sizes='40px'
                            loading='eager'
                            className='size-10 shrink-0 rounded-full object-cover'
                        />
                    ) : (
                        <span
                            className='flex size-10 shrink-0 items-center justify-center rounded-full bg-navy type-review font-semibold text-white'
                            aria-hidden='true'>
                            {review.name.charAt(0).toUpperCase()}
                        </span>
                    )}
                    <div className='min-w-0'>
                        <h3 className='truncate type-review font-semibold text-black'>{review.name}</h3>
                        <p className='min-h-4 type-review text-[13px] leading-4 text-ink-muted'>{timeAgo}</p>
                    </div>
                </div>
                <IconImage src='/images/icons/google-g.svg' size={22} className='size-[22px]' />
            </header>
            <div className='mt-3 flex items-center'>
                <Stars size='sm' rating={review.rating} />
                <VerifiedBadge />
            </div>
            <p className='mt-2.5 line-clamp-4 type-review text-black'>{review.text}</p>
            {review.text ? (
                <a
                    href={reviewsUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='mt-auto type-review text-sm text-ink-muted hover:text-ink'>
                    {readMoreLabel}
                    <span className='sr-only'> review by {review.name}</span>
                </a>
            ) : null}
        </article>
    );
}

interface ReviewsSliderProps {
    reviews: ReadonlyArray<Review>;
    readMoreLabel: string;
    reviewsUrl: string;
}

/**
 * Google review cards (#F4F4F4, 12px radius) in a looping slider: 268px cards with the next card peeking in,
 * overlaid arrows, drag/swipe, and autoplay — as in the live site's review widget.
 */
export function ReviewsSlider({ reviews, readMoreLabel, reviewsUrl }: ReviewsSliderProps) {
    return (
        <Carousel opts={{ align: 'start', loop: true }} aria-label='Google reviews' className='relative'>
            <CarouselContent className='-ml-4'>
                {reviews.map((review) => (
                    <CarouselItem
                        key={`${review.name}-${review.date}`}
                        className='basis-[88%] pl-4 sm:basis-[268px] md:basis-[284px]'>
                        <ReviewCard review={review} readMoreLabel={readMoreLabel} reviewsUrl={reviewsUrl} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <SliderControls />
        </Carousel>
    );
}

export { Stars };

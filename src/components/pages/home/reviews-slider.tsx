'use client';

import { type ReactNode, useEffect, useState, useSyncExternalStore } from 'react';

import Image from 'next/image';

import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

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
        'flex size-11 items-center justify-center rounded-[5px] border border-line bg-surface text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white';
    return (
        <div className='flex gap-2'>
            <button type='button' aria-label='Previous review' onClick={scrollPrev} className={arrow}>
                <ChevronLeft className='size-5' aria-hidden='true' />
            </button>
            <button type='button' aria-label='Next review' onClick={scrollNext} className={arrow}>
                <ChevronRight className='size-5' aria-hidden='true' />
            </button>
        </div>
    );
}

/** Thin progress track showing the current position in the loop. */
function SliderProgress() {
    const { selectedIndex, snapCount } = useCarouselControls();
    if (snapCount < 2) return null;
    const width = 100 / snapCount;
    return (
        <div className='relative mt-8 h-[3px] overflow-hidden rounded-[2px] bg-line' aria-hidden='true'>
            <span
                className='absolute inset-y-0 rounded-[2px] bg-navy transition-[left] duration-500 ease-card'
                style={{ width: `${width}%`, left: `${selectedIndex * width}%` }}
            />
        </div>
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
        <article className='group relative flex h-full min-h-[280px] flex-col rounded-[5px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-navy/30'>
            <Quote
                className='absolute top-5 right-5 size-9 fill-navy-soft text-navy-soft transition-colors duration-300 group-hover:fill-coral-soft group-hover:text-coral-soft'
                aria-hidden='true'
            />
            <div className='flex items-center'>
                <Stars size='sm' rating={review.rating} />
                <VerifiedBadge />
            </div>
            <p className='mt-4 line-clamp-5 text-[15px] leading-relaxed text-text'>{review.text}</p>
            {review.text ? (
                <a
                    href={reviewsUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='mt-2 self-start text-sm font-medium text-navy underline-offset-4 hover:underline'>
                    {readMoreLabel}
                    <span className='sr-only'> review by {review.name}</span>
                </a>
            ) : null}
            <footer className='mt-auto flex items-center gap-3 border-t border-line pt-4'>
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
                        className='flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white'
                        aria-hidden='true'>
                        {review.name.charAt(0).toUpperCase()}
                    </span>
                )}
                <div className='min-w-0 flex-1'>
                    <h3 className='truncate font-poppins text-[15px] font-medium text-ink'>{review.name}</h3>
                    <p className='min-h-4 text-[13px] leading-4 text-ink-muted'>{timeAgo}</p>
                </div>
                <IconImage src='/images/icons/google-g.svg' size={20} className='size-5 shrink-0' />
            </footer>
        </article>
    );
}

interface ReviewsSliderProps {
    reviews: ReadonlyArray<Review>;
    readMoreLabel: string;
    reviewsUrl: string;
    /** Section heading, rendered beside the arrows. */
    header?: ReactNode;
}

/** Google review cards in a looping, autoplaying slider with header arrows and a progress track. */
export function ReviewsSlider({ reviews, readMoreLabel, reviewsUrl, header }: ReviewsSliderProps) {
    return (
        <Carousel opts={{ align: 'start', loop: true }} aria-label='Google reviews'>
            <div className='mb-8 flex items-end justify-between gap-6'>
                <div>{header}</div>
                <SliderControls />
            </div>
            <CarouselContent className='-ml-5'>
                {reviews.map((review) => (
                    <CarouselItem
                        key={`${review.name}-${review.date}`}
                        className='basis-[88%] pl-5 sm:basis-1/2 xl:basis-1/3'>
                        <ReviewCard review={review} readMoreLabel={readMoreLabel} reviewsUrl={reviewsUrl} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <SliderProgress />
        </Carousel>
    );
}

export { Stars, VerifiedBadge, useTimeAgo };

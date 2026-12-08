'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import Image from 'next/image';

import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

import { IconImage } from '@/components/shared/icon-image';
import { cn } from '@/lib/utils';
import type { Review } from '@/types';

import { Stars, VerifiedBadge, useTimeAgo } from './reviews-slider';

const AUTOPLAY_MS = 6000;
/** Circumference of the progress ring (r = 25.5). */
const RING = 2 * Math.PI * 25.5;

function Avatar({ review, className }: { review: Review; className?: string }) {
    return review.avatar ? (
        <Image
            src={review.avatar}
            alt=''
            width={56}
            height={56}
            sizes='56px'
            className={cn('shrink-0 rounded-full object-cover', className)}
        />
    ) : (
        <span
            aria-hidden='true'
            className={cn(
                'flex shrink-0 items-center justify-center rounded-full bg-coral font-semibold text-white',
                className
            )}>
            {review.name.charAt(0).toUpperCase()}
        </span>
    );
}

function Byline({ review }: { review: Review }) {
    const timeAgo = useTimeAgo(review.date);
    return (
        <div className='flex items-center gap-3.5'>
            <Avatar review={review} className='size-12 ring-2 ring-white/25' />
            <div className='min-w-0'>
                <p className='truncate font-poppins text-base font-medium text-white'>{review.name}</p>
                <p className='min-h-5 text-sm text-white/60'>
                    {timeAgo ? `Google review, ${timeAgo}` : 'Google review'}
                </p>
            </div>
        </div>
    );
}

interface ReviewsSpotlightProps {
    reviews: ReadonlyArray<Review>;
    readMoreLabel: string;
    reviewsUrl: string;
}

/**
 * One review at a time, set large on a navy panel; the reviewers' faces underneath act as the navigation.
 * Auto-advances (paused on hover/focus); visitors can also pick a review or use the arrows.
 */
export function ReviewsSpotlight({ reviews: allReviews, readMoreLabel, reviewsUrl }: ReviewsSpotlightProps) {
    const [index, setIndex] = useState(0);
    // Fuller stories first so the spotlight opens on a review that says something; one-liners follow.
    const reviews = useMemo(
        () => [...allReviews].sort((a, b) => Number(b.text.length >= 120) - Number(a.text.length >= 120)),
        [allReviews]
    );
    const [paused, setPaused] = useState(false);
    const ringRef = useRef<SVGCircleElement>(null);
    const clock = useRef({ index: -1, elapsed: 0 });

    // Autoplay clock (rAF): fills the active avatar's ring, advances when full, freezes while paused.
    useEffect(() => {
        if (clock.current.index !== index) clock.current = { index, elapsed: 0 };
        const ring = ringRef.current;
        const paint = (value: number) => ring?.setAttribute('stroke-dashoffset', String(RING * (1 - value)));
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            paint(1);
            return;
        }
        paint(clock.current.elapsed / AUTOPLAY_MS);
        if (paused || reviews.length < 2) return;
        let frame = 0;
        let last = performance.now();
        const tick = (now: number) => {
            clock.current.elapsed += now - last;
            last = now;
            const value = Math.min(1, clock.current.elapsed / AUTOPLAY_MS);
            paint(value);
            if (value >= 1) {
                setIndex((current) => (current + 1) % reviews.length);
                return;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [paused, index, reviews.length]);

    if (reviews.length === 0) return null;
    const review = reviews[index];

    const go = (step: number) => setIndex((current) => (current + step + reviews.length) % reviews.length);
    const counter = (n: number) => String(n).padStart(2, '0');
    const arrow =
        'flex size-11 items-center justify-center rounded-[5px] border border-white/25 text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}>
            <figure className='relative overflow-hidden rounded-[5px] bg-navy px-6 py-10 sm:px-10 lg:px-16 lg:py-14'>
                <Quote
                    aria-hidden='true'
                    className='pointer-events-none absolute top-8 right-8 size-24 fill-white/[0.06] text-transparent lg:top-10 lg:right-14 lg:size-32'
                />
                <div className='relative flex items-center gap-3'>
                    <div className='flex items-center'>
                        <Stars size='lg' rating={review.rating} />
                        <VerifiedBadge />
                    </div>
                    <IconImage
                        src='/images/icons/google-g.svg'
                        size={24}
                        className='size-6 rounded-full bg-white p-1'
                    />
                </div>

                <div className='relative mt-7 min-h-[150px] lg:min-h-[170px]'>
                    <AnimatePresence mode='wait' initial={false}>
                        <m.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}>
                            <blockquote className='line-clamp-6 max-w-[860px] font-poppins text-xl leading-[1.55] font-normal text-white sm:text-2xl lg:line-clamp-5 lg:text-[28px] lg:leading-[1.5]'>
                                {review.text}
                            </blockquote>
                            <a
                                href={reviewsUrl}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='mt-4 inline-block text-sm font-medium text-coral underline-offset-4 hover:underline'>
                                {readMoreLabel}
                                <span className='sr-only'> review by {review.name} on Google</span>
                            </a>
                        </m.div>
                    </AnimatePresence>
                </div>

                <figcaption className='relative mt-8 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between'>
                    <AnimatePresence mode='wait' initial={false}>
                        <m.div
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}>
                            <Byline review={review} />
                        </m.div>
                    </AnimatePresence>
                    <div className='flex items-center gap-4'>
                        <span className='font-poppins text-sm text-white/60 tabular-nums' aria-live='polite'>
                            <span className='text-white'>{counter(index + 1)}</span> / {counter(reviews.length)}
                        </span>
                        <div className='flex gap-2'>
                            <button type='button' aria-label='Previous review' onClick={() => go(-1)} className={arrow}>
                                <ChevronLeft className='size-5' aria-hidden='true' />
                            </button>
                            <button type='button' aria-label='Next review' onClick={() => go(1)} className={arrow}>
                                <ChevronRight className='size-5' aria-hidden='true' />
                            </button>
                        </div>
                    </div>
                </figcaption>
            </figure>

            <ul className='mt-5 flex [scrollbar-width:none] gap-2 overflow-x-auto p-1' aria-label='Choose a review'>
                {reviews.map((item, i) => {
                    const active = i === index;
                    return (
                        <li key={`${item.name}-${item.date}`} className='shrink-0'>
                            <button
                                type='button'
                                onClick={() => setIndex(i)}
                                aria-label={`Show review by ${item.name}`}
                                aria-pressed={active}
                                className={cn(
                                    'relative block size-[54px] rounded-full p-[5px] transition-[opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                    active ? '' : 'opacity-60 hover:scale-105 hover:opacity-100'
                                )}>
                                {active ? (
                                    /* Ring fills over the autoplay interval; when it completes the next review shows (pauses with the slider, off for reduced motion). */
                                    <svg
                                        viewBox='0 0 54 54'
                                        aria-hidden='true'
                                        className='pointer-events-none absolute inset-0 size-full -rotate-90'>
                                        <circle
                                            cx='27'
                                            cy='27'
                                            r='25.5'
                                            fill='none'
                                            strokeWidth='2'
                                            className='stroke-coral/20'
                                        />
                                        <circle
                                            cx='27'
                                            cy='27'
                                            r='25.5'
                                            fill='none'
                                            strokeWidth='2'
                                            strokeLinecap='round'
                                            ref={ringRef}
                                            strokeDasharray={RING}
                                            strokeDashoffset={RING}
                                            className='stroke-coral'
                                        />
                                    </svg>
                                ) : null}
                                <Avatar review={item} className='size-11 text-sm' />
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

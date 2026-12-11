'use client';

import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';

import Image from 'next/image';

import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

import { BrandGlyph } from '@/components/layout/social-icon';
import { cn } from '@/lib/utils';
import type { Review } from '@/types';

import { Stars, useTimeAgo } from './reviews-slider';

/** Reviews longer than this get a "Read full review" toggle (the quote is clamped to 5 lines until opened). */
const LONG_REVIEW = 260;

function initials(name: string) {
    const parts = name.trim().split(/\s+/);
    return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts.at(-1)?.[0] ?? '') : '')).toUpperCase();
}

function Avatar({ review, className }: { review: Review; className?: string }) {
    return review.avatar ? (
        <Image
            src={review.avatar}
            alt=''
            width={44}
            height={44}
            sizes='44px'
            className={cn('shrink-0 rounded-full object-cover', className)}
        />
    ) : (
        <span
            aria-hidden='true'
            className={cn(
                'flex shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-semibold text-white',
                className
            )}>
            {initials(review.name)}
        </span>
    );
}

function Byline({ review }: { review: Review }) {
    const timeAgo = useTimeAgo(review.date);
    return (
        <div className='flex min-w-0 items-center gap-3'>
            <Avatar review={review} className='size-10' />
            <div className='min-w-0'>
                <p className='truncate text-[15px] font-semibold text-white'>{review.name}</p>
                <p className='min-h-5 text-[13px] text-on-dark-muted'>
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

/** Time each review stays up while autoplay runs. */
const AUTOPLAY_MS = 7000;

/**
 * One review at a time on a navy panel. It advances on its own: the active avatar's ring fills over AUTOPLAY_MS and,
 * when it completes, the next review slides in from the direction of travel. Autoplay (and the ring) pauses on hover,
 * keyboard focus, an expanded review, or when the panel is off screen; reduced-motion visitors get no autoplay.
 */
export function ReviewsSpotlight({ reviews: allReviews, readMoreLabel, reviewsUrl }: ReviewsSpotlightProps) {
    // Fuller stories first so the spotlight opens on a review that says something; one-liners follow.
    const reviews = useMemo(
        () => [...allReviews].sort((a, b) => Number(b.text.length >= 120) - Number(a.text.length >= 120)),
        [allReviews]
    );
    const rootRef = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const [expanded, setExpanded] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(true);

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setReducedMotion(query.matches);
        sync();
        query.addEventListener('change', sync);
        const root = rootRef.current;
        const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
        if (root) observer.observe(root);
        return () => {
            query.removeEventListener('change', sync);
            observer.disconnect();
        };
    }, []);

    const autoplay = !reducedMotion && reviews.length > 1;
    const running = autoplay && !hovered && !focused && !expanded && onScreen;

    if (reviews.length === 0) return null;
    const review = reviews[index];
    const isLong = review.text.length > LONG_REVIEW;

    const select = (next: number, dir?: 1 | -1) => {
        const target = (next + reviews.length) % reviews.length;
        if (target === index) return;
        setDirection(dir ?? (next > index ? 1 : -1));
        setIndex(target);
        setExpanded(false);
    };
    const counter = (n: number) => String(n).padStart(2, '0');
    const arrow =
        'flex size-11 items-center justify-center rounded-md border border-white/30 text-white transition-colors duration-150 hover:bg-navy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

    return (
        <div
            ref={rootRef}
            className='flex h-full flex-col gap-5'
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
            }}>
            <figure className='relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl bg-navy p-6 text-white md:p-8'>
                <div key={index} style={{ '--review-dir': direction } as CSSProperties} className='animate-review-in'>
                    <div className='flex flex-wrap items-center justify-between gap-3'>
                        <span className='flex items-center gap-3'>
                            <Stars size='sm' rating={review.rating} />
                            <span className='flex items-center gap-1.5 text-[13px] text-on-dark-muted'>
                                <span className='flex size-5 items-center justify-center rounded-sm bg-white'>
                                    <BrandGlyph glyph='google' className='size-3.5 text-navy' />
                                </span>
                                Google review
                            </span>
                        </span>
                        <a
                            href={reviewsUrl}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='text-[13px] font-medium text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                            {readMoreLabel}
                            <span className='sr-only'>, review by {review.name}</span>
                        </a>
                    </div>
                    <blockquote
                        id='review-spotlight-quote'
                        aria-live={running ? 'off' : 'polite'}
                        className={cn(
                            'mt-5 max-w-[66ch] text-[17px] leading-[1.6] text-white md:text-[19px]',
                            !expanded && 'line-clamp-5'
                        )}>
                        {review.text}
                    </blockquote>
                    {isLong ? (
                        <button
                            type='button'
                            aria-expanded={expanded}
                            aria-controls='review-spotlight-quote'
                            onClick={() => setExpanded((open) => !open)}
                            className='mt-3 inline-flex min-h-11 items-center gap-1 text-[15px] font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                            {expanded ? 'Show less' : 'Read full review'}
                            <ChevronDown className={cn('size-4', expanded && 'rotate-180')} aria-hidden='true' />
                        </button>
                    ) : null}
                </div>

                <figcaption className='mt-7 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between'>
                    <div
                        key={index}
                        style={{ '--review-dir': direction } as CSSProperties}
                        className='animate-review-in'>
                        <Byline review={review} />
                    </div>
                    <div className='flex items-center gap-3'>
                        <span className='text-[13px] text-on-dark-muted tabular-nums'>
                            {counter(index + 1)} / {counter(reviews.length)}
                        </span>
                        <button
                            type='button'
                            aria-label='Previous review'
                            onClick={() => select(index - 1, -1)}
                            className={arrow}>
                            <ChevronLeft className='size-5' aria-hidden='true' />
                        </button>
                        <button
                            type='button'
                            aria-label='Next review'
                            onClick={() => select(index + 1, 1)}
                            className={arrow}>
                            <ChevronRight className='size-5' aria-hidden='true' />
                        </button>
                    </div>
                </figcaption>
            </figure>

            <div className='flex flex-col gap-3 rounded-lg border border-line bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between'>
                <ul className='flex flex-wrap gap-2' aria-label='Choose a review'>
                    {reviews.map((item, i) => {
                        const active = i === index;
                        return (
                            <li key={`${item.name}-${item.date}`} className='relative'>
                                {active && autoplay ? (
                                    // Progress ring: fills around the active avatar; when it completes, the next review shows.
                                    <svg
                                        aria-hidden='true'
                                        viewBox='0 0 52 52'
                                        className='pointer-events-none absolute -inset-1 size-13 -rotate-90'>
                                        <circle
                                            cx='26'
                                            cy='26'
                                            r='25'
                                            fill='none'
                                            strokeWidth='2'
                                            className='stroke-line'
                                        />
                                        <circle
                                            key={index}
                                            cx='26'
                                            cy='26'
                                            r='25'
                                            fill='none'
                                            strokeWidth='2'
                                            strokeLinecap='round'
                                            pathLength={100}
                                            strokeDasharray='100'
                                            onAnimationEnd={() => select(index + 1, 1)}
                                            style={{
                                                animationDuration: `${AUTOPLAY_MS}ms`,
                                                animationPlayState: running ? 'running' : 'paused'
                                            }}
                                            className='animate-review-ring stroke-navy'
                                        />
                                    </svg>
                                ) : null}
                                <button
                                    type='button'
                                    onClick={() => select(i)}
                                    aria-label={`Show review by ${item.name}`}
                                    aria-pressed={active}
                                    className={cn(
                                        'block rounded-full outline-2 outline-offset-2 transition-[outline-color,opacity] duration-300 ease-out focus-visible:outline-navy',
                                        active
                                            ? autoplay
                                                ? 'outline-transparent'
                                                : 'outline-navy'
                                            : 'opacity-75 outline-transparent hover:opacity-100'
                                    )}>
                                    <Avatar review={item} className='size-11' />
                                </button>
                            </li>
                        );
                    })}
                </ul>
                <p className='hidden shrink-0 text-[13px] text-ink-muted sm:block'>
                    Select a student to read their review
                </p>
            </div>
        </div>
    );
}

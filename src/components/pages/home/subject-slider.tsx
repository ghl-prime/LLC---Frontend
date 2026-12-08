'use client';

import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface SubjectCourse {
    slug: string;
    title: string;
    href: string;
    category: string;
    level?: string;
    description?: string;
    duration?: string;
    image?: { src: string; alt: string };
}

const ALL = 'All subjects';
/** Time each position is shown before the slider advances on its own. */
const AUTOPLAY_MS = 4000;

/** Trims "3 Years (Full-time) or 4 Years with Foundation" style durations to the first option. */
function shortDuration(duration: string) {
    return duration.split(/\s+or\s+/i)[0].trim();
}

function SubjectCard({ course, ctaLabel }: { course: SubjectCourse; ctaLabel: string }) {
    return (
        <Link
            href={course.href}
            className='group relative isolate flex h-[440px] flex-col justify-between overflow-hidden rounded-[5px] bg-navy p-5 text-white focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none'>
            {course.image ? (
                <Image
                    src={course.image.src}
                    alt=''
                    fill
                    sizes='(min-width: 640px) 320px, 280px'
                    className='-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none'
                />
            ) : null}
            <span
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-linear-to-t from-navy-dark via-navy-dark/45 to-navy-dark/5 transition-colors duration-500 group-hover:via-navy-dark/75'
            />

            <span className='flex items-start justify-between gap-3'>
                {course.level ? (
                    <span className='rounded-[5px] bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy backdrop-blur-sm'>
                        {course.level}
                    </span>
                ) : (
                    <span />
                )}
                <span className='flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-[background-color,border-color,rotate] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral motion-reduce:transition-none'>
                    <ArrowUpRight className='size-4' aria-hidden='true' />
                </span>
            </span>

            <span className='flex flex-col'>
                <span className='text-[13px] font-medium text-coral-soft'>{course.category}</span>
                <span className='mt-1.5 line-clamp-3 font-poppins text-xl leading-snug font-semibold'>
                    {course.title}
                </span>
                {course.duration ? (
                    <span className='mt-3 flex items-center gap-2 text-sm text-white/75'>
                        <Clock className='size-3.5' aria-hidden='true' />
                        {shortDuration(course.duration)}
                    </span>
                ) : null}

                {/* Revealed on hover (always open on touch screens). */}
                <span className='grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none [@media(hover:none)]:grid-rows-[1fr]'>
                    <span className='overflow-hidden'>
                        {course.description ? (
                            <span className='mt-4 line-clamp-3 border-t border-white/15 pt-4 text-sm leading-6 text-white/80'>
                                {course.description}
                            </span>
                        ) : null}
                        <span className='mt-3 inline-block text-sm font-semibold text-white underline decoration-coral decoration-2 underline-offset-4 first-letter:uppercase'>
                            {ctaLabel}
                        </span>
                    </span>
                </span>
            </span>
        </Link>
    );
}

/**
 * Subject filter pills over a scroll-snap slider of photo cards, with prev/next buttons and a progress bar that
 * tracks the scroll position. Swipe and trackpad scrolling work natively;
 * it also advances on its own (see AUTOPLAY_MS).
 */
export function SubjectSlider({
    courses,
    ctaLabel,
    footer
}: {
    courses: ReadonlyArray<SubjectCourse>;
    ctaLabel: string;
    footer?: ReactNode;
}) {
    const trackRef = useRef<HTMLUListElement>(null);
    const [filter, setFilter] = useState(ALL);
    // thumb = share of the track that is visible, so the bar doubles as a "how much is left" cue.
    const [metrics, setMetrics] = useState({ progress: 0, thumb: 0.35, start: true, end: false });

    const categories = useMemo(() => [ALL, ...new Set(courses.map((course) => course.category))], [courses]);
    const visible = useMemo(
        () => (filter === ALL ? courses : courses.filter((course) => course.category === filter)),
        [courses, filter]
    );

    const measure = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const max = track.scrollWidth - track.clientWidth;
        setMetrics({
            progress: max > 0 ? track.scrollLeft / max : 0,
            thumb: track.scrollWidth > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1,
            start: track.scrollLeft <= 4,
            end: track.scrollLeft >= max - 4
        });
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        track.scrollTo({ left: 0 });
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(track);
        return () => observer.disconnect();
    }, [visible, measure]);

    const step = (direction: 1 | -1) => {
        const track = trackRef.current;
        const card = track?.querySelector('li');
        if (!track || !card) return;
        track.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20), behavior: 'smooth' });
    };

    // Autoplay: advance one card every AUTOPLAY_MS and loop back to the start at the end. Pauses while the pointer or
    // keyboard focus is inside, while the slider is off screen or the tab is hidden, and never runs for reduced motion.
    const rootRef = useRef<HTMLDivElement>(null);
    const pausedRef = useRef(false);
    useEffect(() => {
        const root = rootRef.current;
        const track = trackRef.current;
        if (!root || !track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let onScreen = false;
        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
        });
        observer.observe(root);
        const timer = window.setInterval(() => {
            if (pausedRef.current || !onScreen || document.hidden) return;
            const max = track.scrollWidth - track.clientWidth;
            if (max <= 0) return;
            const card = track.querySelector('li');
            if (track.scrollLeft >= max - 4 || !card) track.scrollTo({ left: 0, behavior: 'smooth' });
            else track.scrollBy({ left: card.getBoundingClientRect().width + 20, behavior: 'smooth' });
        }, AUTOPLAY_MS);
        return () => {
            window.clearInterval(timer);
            observer.disconnect();
        };
    }, [visible]);
    const pause = () => {
        pausedRef.current = true;
    };
    const resume = () => {
        pausedRef.current = false;
    };

    const { progress, thumb } = metrics;

    const arrow =
        'flex size-11 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-35';

    return (
        <div
            ref={rootRef}
            onMouseEnter={pause}
            onMouseLeave={resume}
            onFocus={pause}
            onBlur={resume}
            onTouchStart={pause}
            onTouchEnd={resume}>
            <div className='flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between'>
                <ul
                    className='-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden'
                    aria-label='Filter by subject'>
                    {categories.map((category) => (
                        <li key={category} className='shrink-0'>
                            <button
                                type='button'
                                onClick={() => setFilter(category)}
                                aria-pressed={filter === category}
                                className={cn(
                                    'h-10 rounded-[5px] border px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200',
                                    filter === category
                                        ? 'border-navy bg-navy text-white'
                                        : 'border-line bg-white text-ink-muted hover:border-navy/40 hover:text-navy'
                                )}>
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
                <div className='hidden shrink-0 gap-2 lg:flex'>
                    <button
                        type='button'
                        onClick={() => step(-1)}
                        disabled={metrics.start}
                        aria-label='Previous courses'
                        className={arrow}>
                        <ArrowLeft className='size-[18px]' aria-hidden='true' />
                    </button>
                    <button
                        type='button'
                        onClick={() => step(1)}
                        disabled={metrics.end}
                        aria-label='Next courses'
                        className={arrow}>
                        <ArrowRight className='size-[18px]' aria-hidden='true' />
                    </button>
                </div>
            </div>

            <ul
                ref={trackRef}
                onScroll={measure}
                aria-live='polite'
                className='mt-8 flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden'>
                {visible.map((course) => (
                    <li key={course.slug} className='w-[280px] shrink-0 snap-start sm:w-[320px]'>
                        <SubjectCard course={course} ctaLabel={ctaLabel} />
                    </li>
                ))}
            </ul>

            <div className='mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex items-center gap-4 sm:w-[min(420px,50%)]'>
                    <div className='relative h-[3px] flex-1 overflow-hidden rounded-full bg-line' aria-hidden='true'>
                        <span
                            className='absolute inset-y-0 rounded-full bg-coral transition-[left] duration-150'
                            style={{ width: `${thumb * 100}%`, left: `${progress * (1 - thumb) * 100}%` }}
                        />
                    </div>
                    <span className='text-sm text-ink-muted tabular-nums'>
                        {visible.length} {visible.length === 1 ? 'course' : 'courses'}
                    </span>
                    <div className='flex gap-2 lg:hidden'>
                        <button
                            type='button'
                            onClick={() => step(-1)}
                            disabled={metrics.start}
                            aria-label='Previous courses'
                            className={arrow}>
                            <ArrowLeft className='size-[18px]' aria-hidden='true' />
                        </button>
                        <button
                            type='button'
                            onClick={() => step(1)}
                            disabled={metrics.end}
                            aria-label='Next courses'
                            className={arrow}>
                            <ArrowRight className='size-[18px]' aria-hidden='true' />
                        </button>
                    </div>
                </div>
                {footer}
            </div>
        </div>
    );
}

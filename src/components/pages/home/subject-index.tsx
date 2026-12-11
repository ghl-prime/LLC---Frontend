'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface IndexCourse {
    slug: string;
    title: string;
    href: string;
    category: string;
    level?: string;
    duration?: string;
    image?: { src: string; alt: string };
}

const ALL = 'All subjects';
/** Delay between automatic slides. */
const AUTOPLAY_MS = 1000;

const shortDuration = (duration: string) => duration.split(/\s+or\s+|\(/i)[0].trim();

const arrowClass =
    'flex size-11 items-center justify-center rounded-md border border-line bg-surface text-navy transition-colors duration-150 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:pointer-events-none disabled:opacity-40';

/** One course: photo, title, level and duration. The whole card is one link; hover underlines the title. */
function SubjectCard({ course }: { course: IndexCourse }) {
    return (
        <Link
            href={course.href}
            className='group flex h-full flex-col overflow-hidden rounded-lg bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
            <span className='relative block aspect-[555/330] overflow-hidden bg-surface-strong'>
                {course.image ? (
                    <Image
                        src={course.image.src}
                        alt=''
                        fill
                        sizes='(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 85vw'
                        className='object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none'
                    />
                ) : null}
            </span>
            <span className='flex flex-1 flex-col p-6'>
                <span className='line-clamp-2 min-h-14 font-heading text-[19px] leading-7 font-bold text-navy transition-colors duration-300 group-hover:text-primary'>
                    {course.title}
                </span>
                <span className='mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-[14px] font-medium'>
                    {course.level ? (
                        <span className='rounded-sm bg-navy-soft px-2 py-0.5 font-semibold text-navy'>
                            {course.level}
                        </span>
                    ) : null}
                    {course.duration ? (
                        <span className='inline-flex items-center gap-1.5 text-ink-muted'>
                            <Clock3 className='size-4' aria-hidden='true' />
                            {shortDuration(course.duration)}
                        </span>
                    ) : null}
                    <span className='ml-auto flex size-9 items-center justify-center rounded-md bg-navy text-white transition-colors duration-300 group-hover:bg-primary'>
                        <ArrowRight className='size-4 group-hover:hidden' aria-hidden='true' />
                        <ArrowUpRight className='hidden size-[18px] group-hover:block' aria-hidden='true' />
                    </span>
                </span>
            </span>
        </Link>
    );
}

/**
 * Subject filter (one scrollable row of chips with counts) over a looping carousel of course cards. Prev/next buttons,
 * swipe, and autoplay that pauses on hover, focus, off screen and for reduced motion.
 */
export function SubjectIndex({ courses }: { courses: ReadonlyArray<IndexCourse> }) {
    const [subject, setSubject] = useState(ALL);
    const [viewportRef, api] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1, duration: 38 });
    const rootRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [canScroll, setCanScroll] = useState(false);
    const [selected, setSelected] = useState(0);

    const subjects = useMemo(() => {
        const counts = new Map<string, number>();
        for (const course of courses) counts.set(course.category, (counts.get(course.category) ?? 0) + 1);
        return [
            [ALL, courses.length] as const,
            ...[...counts.entries()].toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        ];
    }, [courses]);

    const filtered = subject === ALL ? courses : courses.filter((course) => course.category === subject);

    useEffect(() => {
        if (!api) return;
        const sync = () => {
            setSelected(api.selectedScrollSnap());
            setCanScroll(api.canScrollNext() || api.canScrollPrev());
        };
        sync();
        api.on('select', sync).on('reInit', sync);
        return () => {
            api.off('select', sync).off('reInit', sync);
        };
    }, [api]);

    useEffect(() => {
        api?.reInit();
        api?.scrollTo(0, true);
    }, [api, subject]);

    useEffect(() => {
        const node = rootRef.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => setOnScreen(Boolean(entry?.isIntersecting)), {
            threshold: 0.3
        });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!api || paused || !onScreen || !canScroll) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setTimeout(() => api.scrollNext(), AUTOPLAY_MS);
        return () => window.clearTimeout(id);
    }, [api, paused, onScreen, canScroll, selected]);

    const prev = useCallback(() => api?.scrollPrev(), [api]);
    const next = useCallback(() => api?.scrollNext(), [api]);

    return (
        <div ref={rootRef}>
            <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
                <div
                    role='group'
                    aria-label='Filter by subject'
                    className='-mx-5 flex min-w-0 [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0 lg:mask-[linear-gradient(to_right,black_90%,transparent)] lg:pr-10'>
                    {subjects.map(([name, count]) => {
                        const isSelected = name === subject;
                        return (
                            <button
                                key={name}
                                type='button'
                                aria-pressed={isSelected}
                                onClick={() => setSubject(name)}
                                className={cn(
                                    'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-[15px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                    isSelected
                                        ? 'border-navy bg-navy text-white'
                                        : 'border-line bg-surface text-navy hover:border-navy'
                                )}>
                                {name}
                                <span
                                    className={cn(
                                        'rounded-sm px-1.5 py-0.5 text-[13px] leading-4 tabular-nums',
                                        isSelected ? 'bg-white text-navy' : 'bg-surface-soft text-ink-muted'
                                    )}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className='flex shrink-0 gap-2'>
                    <button
                        type='button'
                        onClick={prev}
                        disabled={!canScroll}
                        aria-label='Previous courses'
                        className={arrowClass}>
                        <ArrowLeft className='size-4' aria-hidden='true' />
                    </button>
                    <button
                        type='button'
                        onClick={next}
                        disabled={!canScroll}
                        aria-label='Next courses'
                        className={arrowClass}>
                        <ArrowRight className='size-4' aria-hidden='true' />
                    </button>
                </div>
            </div>

            <div
                role='region'
                aria-roledescription='carousel'
                aria-label='Courses by subject'
                className='mt-8'
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocusCapture={() => setPaused(true)}
                onBlurCapture={() => setPaused(false)}>
                <div ref={viewportRef} className='overflow-hidden'>
                    <div className='-ml-6 flex touch-pan-y'>
                        {filtered.map((course, index) => (
                            <div
                                key={course.slug}
                                role='group'
                                aria-roledescription='slide'
                                aria-label={`${index + 1} of ${filtered.length}`}
                                className='min-w-0 shrink-0 grow-0 basis-[88%] pl-6 sm:basis-1/2 lg:basis-1/3'>
                                <SubjectCard course={course} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import useEmblaCarousel from 'embla-carousel-react';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, GraduationCap } from 'lucide-react';

import { Container } from '@/components/layout/container';

import { RiseIn } from './stats-bento-motion';

export interface PopularCourse {
    slug: string;
    title: string;
    href: string;
    category: string;
    level?: string;
    duration?: string;
    description?: string;
    image?: { src: string; alt: string };
}

/** Delay between automatic slides. */
const AUTOPLAY_MS = 5000;
const EASE = [0.22, 1, 0.36, 1] as const;

function shortDuration(duration: string) {
    return duration.split(/\s+or\s+|\(/i)[0].trim();
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * Navy course card (white text): a tall inset photo with the subject chip, then the title, a two-line summary, level
 * and duration chips, and a "View course" row pinned to the bottom. The whole card is one link. Hover (client request): the
 * card turns coral (background and border), the coral image chip and arrow tile switch to navy, the arrow becomes an
 * up-right "open" arrow, and the photo eases in.
 */
function CourseCard({ course, ctaLabel }: { course: PopularCourse; ctaLabel: string }) {
    return (
        <article className='group relative flex h-full flex-col rounded-xl border border-navy bg-navy p-3 text-white transition-colors duration-300 hover:border-coral hover:bg-coral'>
            <div className='relative aspect-4/3 overflow-hidden rounded-lg bg-navy-dark'>
                {course.image ? (
                    <Image
                        src={course.image.src}
                        alt={course.image.alt}
                        fill
                        sizes='(min-width: 1024px) 420px, (min-width: 640px) 50vw, 88vw'
                        className='object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none'
                    />
                ) : null}
                <span className='absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-coral px-3 py-1.5 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:bg-navy'>
                    {course.category}
                </span>
            </div>

            <div className='flex flex-1 flex-col px-3 pt-6 pb-3'>
                <h3 className='line-clamp-2 min-h-[3.75rem] font-heading text-[22px] leading-[1.35] font-bold text-white'>
                    <Link
                        href={course.href}
                        className='after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-navy'>
                        {course.title}
                    </Link>
                </h3>
                {course.description ? (
                    <p className='mt-2 line-clamp-2 min-h-12 text-[15px] leading-6 text-on-dark-muted transition-colors duration-300 group-hover:text-white'>
                        {course.description}
                    </p>
                ) : null}
                <div className='mt-4 mb-6 flex flex-wrap gap-2 text-[13px] font-medium text-white'>
                    {course.level ? (
                        <span className='inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 transition-colors duration-300 group-hover:bg-white/20'>
                            <GraduationCap className='size-4' aria-hidden='true' />
                            {course.level}
                        </span>
                    ) : null}
                    {course.duration ? (
                        <span className='inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 transition-colors duration-300 group-hover:bg-white/20'>
                            <Clock3 className='size-4' aria-hidden='true' />
                            {shortDuration(course.duration)}
                        </span>
                    ) : null}
                </div>
                <span className='mt-auto flex items-center justify-between border-t border-white/15 pt-4 text-[16px] font-semibold'>
                    {ctaLabel}
                    <span className='flex size-10 items-center justify-center rounded-md bg-coral transition-colors duration-300 group-hover:bg-navy'>
                        <ArrowRight className='size-4 group-hover:hidden' aria-hidden='true' />
                        <ArrowUpRight className='hidden size-5 group-hover:block' aria-hidden='true' />
                    </span>
                </span>
            </div>
        </article>
    );
}

const arrowClass =
    'flex size-11 items-center justify-center rounded-md border border-line bg-surface text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:pointer-events-none disabled:opacity-40';

/**
 * Popular courses carousel. Loops and auto-advances with Embla's eased scroll; pauses on hover, keyboard focus, when
 * off screen and for reduced motion. Arrows, swipe/drag and the progress line also move it. The track rises in once as a whole.
 */
export function PopularCoursesRail({
    heading,
    cta,
    courses,
    ctaLabel
}: {
    /** Eyebrow and heading (rendered on the server). */
    heading: ReactNode;
    /** Primary CTA shown top right, above the carousel arrows. */
    cta: ReactNode;
    courses: ReadonlyArray<PopularCourse>;
    ctaLabel: string;
}) {
    const [viewportRef, api] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1, duration: 38 });
    const rootRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const [selected, setSelected] = useState(0);
    const [paused, setPaused] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [canScroll, setCanScroll] = useState(false);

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
        const node = rootRef.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => setOnScreen(Boolean(entry?.isIntersecting)), {
            threshold: 0.3
        });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!api || paused || !onScreen || !canScroll || reducedMotion) return;
        const id = window.setTimeout(() => api.scrollNext(), AUTOPLAY_MS);
        return () => window.clearTimeout(id);
    }, [api, paused, onScreen, canScroll, reducedMotion, selected]);

    const prev = useCallback(() => api?.scrollPrev(), [api]);
    const next = useCallback(() => api?.scrollNext(), [api]);

    return (
        <div ref={rootRef}>
            <Container size='wide' className='section-head grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                <RiseIn className='lg:col-span-8'>{heading}</RiseIn>
                <RiseIn
                    delay={0.1}
                    className='flex flex-wrap items-center gap-4 lg:col-span-4 lg:flex-col lg:items-end'>
                    {cta}
                    <div className='flex items-center gap-3'>
                        <span className='font-heading text-[15px] font-bold text-navy tabular-nums' aria-live='polite'>
                            {pad(selected + 1)}
                            <span className='font-medium text-ink-muted'> / {pad(courses.length)}</span>
                        </span>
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
                </RiseIn>
            </Container>
            <Container
                size='wide'
                className='mt-10 lg:mt-12'
                role='region'
                aria-roledescription='carousel'
                aria-label='Popular courses'
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocusCapture={() => setPaused(true)}
                onBlurCapture={() => setPaused(false)}>
                <m.div
                    initial={reducedMotion ? false : { opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: EASE }}>
                    <div ref={viewportRef} className='-my-3 overflow-hidden py-3'>
                        <div className='-ml-6 flex touch-pan-y'>
                            {courses.map((course, index) => (
                                <div
                                    key={course.slug}
                                    role='group'
                                    aria-roledescription='slide'
                                    aria-label={`${index + 1} of ${courses.length}`}
                                    className='min-w-0 shrink-0 grow-0 basis-[88%] pl-6 sm:basis-1/2 lg:basis-1/3'>
                                    <CourseCard course={course} ctaLabel={ctaLabel} />
                                </div>
                            ))}
                        </div>
                    </div>
                </m.div>
            </Container>
        </div>
    );
}

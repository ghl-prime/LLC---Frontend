'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Clock, GraduationCap } from 'lucide-react';

import { cn } from '@/lib/utils';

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

/** Left/right inset that lines the first card up with the page container (max 1300px, 20px gutters). */
const GUTTER = 'max(20px, calc((100vw - 1300px) / 2 + 20px))';

/** Card tints cycle through the brand's soft surfaces so neighbouring cards differ. */
const TINTS = ['bg-navy-soft', 'bg-coral-soft', 'bg-surface-strong', 'bg-[#eef4ea]'];

function shortDuration(duration: string) {
    return duration.split(/\s+or\s+|\(/i)[0].trim();
}

function CourseCard({ course, tint, ctaLabel }: { course: PopularCourse; tint: string; ctaLabel: string }) {
    return (
        <article
            className={cn(
                'group relative flex h-full w-[300px] shrink-0 flex-col rounded-[5px] p-5 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(32,50,106,0.45)] sm:w-[380px] sm:p-6',
                tint
            )}>
            <p className='flex items-center gap-2 text-sm font-medium text-navy'>
                <span className='h-3.5 w-1.5 rounded-r-full bg-coral' aria-hidden='true' />
                {course.category}
            </p>
            <h3 className='mt-4 line-clamp-2 min-h-[3.5rem] font-poppins text-xl leading-7 font-semibold text-ink'>
                <Link href={course.href} className='after:absolute after:inset-0 focus-visible:outline-none'>
                    {course.title}
                </Link>
            </h3>
            {course.description ? (
                <p className='mt-2 line-clamp-2 text-sm leading-6 text-ink-muted'>{course.description}</p>
            ) : null}
            <div className='relative mt-5 aspect-[16/10] overflow-hidden rounded-[5px] bg-white'>
                {course.image ? (
                    <Image
                        src={course.image.src}
                        alt={course.image.alt}
                        fill
                        sizes='380px'
                        className='object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                    />
                ) : null}
            </div>
            <div className='mt-5 flex flex-wrap gap-2'>
                {course.level ? (
                    <span className='inline-flex items-center gap-1.5 rounded-[5px] bg-white px-2.5 py-1 text-[13px] font-medium text-navy'>
                        <GraduationCap className='size-3.5' aria-hidden='true' />
                        {course.level}
                    </span>
                ) : null}
                {course.duration ? (
                    <span className='inline-flex items-center gap-1.5 rounded-[5px] bg-white px-2.5 py-1 text-[13px] font-medium text-navy'>
                        <Clock className='size-3.5' aria-hidden='true' />
                        {shortDuration(course.duration)}
                    </span>
                ) : null}
            </div>
            <span aria-hidden='true' className='min-h-5 flex-1' />
            <span className='flex items-center justify-between border-t border-navy/10 pt-4 text-sm font-semibold text-navy'>
                {ctaLabel}
                <span className='flex size-9 items-center justify-center rounded-full border border-navy/20 transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-white'>
                    <ArrowUpRight className='size-4' aria-hidden='true' />
                </span>
            </span>
        </article>
    );
}

/**
 * Popular courses rail. From lg the section pins and vertical scroll drives the rail sideways (scrolling back
 * reverses it); the outer height is set to exactly the distance the rail needs. Below lg it is a swipe row.
 */
export function PopularCoursesRail({
    children,
    courses,
    ctaLabel
}: {
    /** Section header (rendered on the server), pinned together with the rail. */
    children: ReactNode;
    courses: ReadonlyArray<PopularCourse>;
    ctaLabel: string;
}) {
    const outerRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0);
    const [pinned, setPinned] = useState(false);
    const [position, setPosition] = useState(0);

    useEffect(() => {
        const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
        const measure = () => {
            const viewport = viewportRef.current;
            const track = trackRef.current;
            setPinned(query.matches);
            if (viewport && track) setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
            // The swipe row (below lg) may have scrolled; the pinned rail is moved by transform only.
            if (viewport && query.matches) viewport.scrollLeft = 0;
        };
        measure();
        const observer = new ResizeObserver(measure);
        if (trackRef.current) observer.observe(trackRef.current);
        if (viewportRef.current) observer.observe(viewportRef.current);
        query.addEventListener('change', measure);
        return () => {
            observer.disconnect();
            query.removeEventListener('change', measure);
        };
    }, []);

    const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start 68px', 'end end'] });
    // Short holds at both ends so the first and last cards rest in place before/after the slide.
    const held = useTransform(scrollYProgress, [0.06, 0.94], [0, 1], { clamp: true });
    const smooth = useSpring(held, { stiffness: 160, damping: 30, mass: 0.4 });
    const x = useTransform(smooth, (value) => (pinned ? -value * distance : 0));
    useMotionValueEvent(smooth, 'change', (value) => setPosition(value));

    const current = Math.min(courses.length, Math.max(1, Math.round(position * (courses.length - 1)) + 1));

    return (
        <div
            ref={outerRef}
            className='relative'
            style={pinned ? { height: `calc(100vh + ${Math.round(distance * 1.15)}px)` } : undefined}>
            <div className={cn('flex flex-col', pinned && 'sticky top-[68px] h-[calc(100vh-68px)] justify-center')}>
                {children}
                <div
                    ref={viewportRef}
                    style={{ scrollPaddingLeft: GUTTER }}
                    className={cn(
                        'mt-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
                        pinned ? 'overflow-hidden' : 'snap-x snap-mandatory overflow-x-auto'
                    )}>
                    <m.div
                        ref={trackRef}
                        // Inline padding lines the first card up with the page container (max 1300px, 20px gutters).
                        style={{ x, paddingLeft: GUTTER, paddingRight: GUTTER }}
                        className='relative flex w-max gap-5 pb-4'>
                        {courses.map((course, index) => (
                            <div key={course.slug} className='relative snap-start'>
                                <CourseCard course={course} tint={TINTS[index % TINTS.length]} ctaLabel={ctaLabel} />
                            </div>
                        ))}
                    </m.div>
                </div>
                <div className='mx-auto mt-6 flex w-full max-w-site items-center gap-4 px-5'>
                    <span className='text-sm font-semibold text-navy tabular-nums'>
                        {String(current).padStart(2, '0')}
                    </span>
                    <span className='relative h-[3px] flex-1 overflow-hidden rounded-full bg-line'>
                        <m.span
                            className='absolute inset-y-0 left-0 w-full origin-left rounded-full bg-coral'
                            style={{ scaleX: pinned ? smooth : 1 }}
                        />
                    </span>
                    <span className='text-sm text-ink-muted tabular-nums'>
                        {String(courses.length).padStart(2, '0')}
                    </span>
                </div>
            </div>
        </div>
    );
}

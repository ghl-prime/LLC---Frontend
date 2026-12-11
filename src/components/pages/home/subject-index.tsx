'use client';

import { useMemo, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Clock3 } from 'lucide-react';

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
const INITIAL = 8;
const EASE = [0.22, 1, 0.36, 1] as const;

const shortDuration = (duration: string) => duration.split(/\s+or\s+|\(/i)[0].trim();

/**
 * Subject filter (one scrollable row of chips with counts) over a two-column index of course rows. A row is one link:
 * thumbnail, title, level tag and duration, arrow tile. Hover (client rule): the row turns coral with white text, the
 * coral level tag and the arrow tile switch to navy and the arrow points up-right. Rows rise in on each filter change.
 */
export function SubjectIndex({ courses }: { courses: ReadonlyArray<IndexCourse> }) {
    const [subject, setSubject] = useState(ALL);
    const [expanded, setExpanded] = useState(false);
    const reducedMotion = useReducedMotion();

    const subjects = useMemo(() => {
        const counts = new Map<string, number>();
        for (const course of courses) counts.set(course.category, (counts.get(course.category) ?? 0) + 1);
        return [
            [ALL, courses.length] as const,
            ...[...counts.entries()].toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        ];
    }, [courses]);

    const filtered = subject === ALL ? courses : courses.filter((course) => course.category === subject);
    const visible = expanded ? filtered : filtered.slice(0, INITIAL);
    const hidden = filtered.length - visible.length;

    return (
        <div>
            <div
                role='group'
                aria-label='Filter by subject'
                className='-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0'>
                {subjects.map(([name, count]) => {
                    const selected = name === subject;
                    return (
                        <button
                            key={name}
                            type='button'
                            aria-pressed={selected}
                            onClick={() => {
                                setSubject(name);
                                setExpanded(false);
                            }}
                            className={cn(
                                'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                selected
                                    ? 'border-navy bg-navy text-white'
                                    : 'border-line bg-surface text-navy hover:border-navy'
                            )}>
                            {name}
                            <span
                                className={cn(
                                    'rounded-sm px-1.5 py-0.5 text-[13px] leading-4 tabular-nums',
                                    selected ? 'bg-coral text-white' : 'bg-surface-soft text-ink-muted'
                                )}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            <ul key={subject} className='mt-8 grid gap-3 lg:grid-cols-2 lg:gap-4'>
                {visible.map((course, index) => (
                    <m.li
                        key={course.slug}
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: EASE }}>
                        <Link
                            href={course.href}
                            className='group flex h-full items-center gap-4 rounded-xl border border-line bg-surface p-3 pr-4 transition-colors duration-300 hover:border-coral hover:bg-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                            <span className='relative h-[72px] w-24 shrink-0 overflow-hidden rounded-lg bg-surface-strong sm:h-20 sm:w-28'>
                                {course.image ? (
                                    <Image src={course.image.src} alt='' fill sizes='112px' className='object-cover' />
                                ) : null}
                            </span>
                            <span className='min-w-0 flex-1'>
                                <span className='line-clamp-2 font-heading text-[17px] leading-6 font-bold text-navy transition-colors duration-300 group-hover:text-white'>
                                    {course.title}
                                </span>
                                <span className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium'>
                                    {course.level ? (
                                        <span className='rounded-sm bg-coral px-2 py-0.5 font-semibold text-white transition-colors duration-300 group-hover:bg-navy'>
                                            {course.level}
                                        </span>
                                    ) : null}
                                    {course.duration ? (
                                        <span className='inline-flex items-center gap-1.5 text-ink-muted transition-colors duration-300 group-hover:text-white'>
                                            <Clock3 className='size-4' aria-hidden='true' />
                                            {shortDuration(course.duration)}
                                        </span>
                                    ) : null}
                                </span>
                            </span>
                            <span className='flex size-10 shrink-0 items-center justify-center rounded-md bg-navy-soft text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white'>
                                <ArrowRight className='size-4 group-hover:hidden' aria-hidden='true' />
                                <ArrowUpRight className='hidden size-5 group-hover:block' aria-hidden='true' />
                            </span>
                        </Link>
                    </m.li>
                ))}
            </ul>

            {hidden > 0 ? (
                <div className='mt-6 flex justify-center'>
                    <button
                        type='button'
                        onClick={() => setExpanded(true)}
                        className='inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-[16px] font-semibold text-navy underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                        Show {hidden} more {hidden === 1 ? 'course' : 'courses'}
                        <ChevronDown className='size-4' aria-hidden='true' />
                    </button>
                </div>
            ) : null}
        </div>
    );
}

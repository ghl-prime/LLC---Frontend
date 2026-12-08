'use client';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { AnimatePresence, m } from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    Brain,
    Briefcase,
    ChevronDown,
    Cpu,
    GraduationCap,
    HeartPulse,
    type LucideIcon,
    Music,
    Palette
} from 'lucide-react';

import { cn } from '@/lib/utils';

export interface StudySubject {
    name: string;
    total: number;
    href: string;
    courses: ReadonlyArray<{
        slug: string;
        title: string;
        href: string;
        level?: string;
        duration?: string;
        image?: { src: string; alt: string };
    }>;
}

const ICONS: Record<string, LucideIcon> = {
    'Business & Management': Briefcase,
    'Computing & Technology': Cpu,
    'Health & Social Care': HeartPulse,
    Psychology: Brain,
    'Fashion & Creative Arts': Palette,
    'Music and Performing Arts': Music
};

const EASE = [0.22, 1, 0.36, 1] as const;

function shortDuration(duration: string) {
    return duration.split(/\s+or\s+|\(/i)[0].trim();
}

/**
 * Subject accordion: one subject open at a time. Opening a subject reveals up to four of its courses (staggered in)
 * and, when it has more, a "View all" link to the filtered Courses page.
 */
export function StudySubjects({ subjects }: { subjects: ReadonlyArray<StudySubject> }) {
    const [open, setOpen] = useState(subjects[0]?.name ?? '');

    return (
        <ul className='flex flex-col gap-3'>
            {subjects.map((subject) => {
                const Icon = ICONS[subject.name] ?? GraduationCap;
                const isOpen = open === subject.name;
                const panelId = `subject-${subject.name.replace(/\W+/g, '-').toLowerCase()}`;
                return (
                    <li
                        key={subject.name}
                        className={cn(
                            'overflow-hidden rounded-[5px] border transition-[border-color,box-shadow,background-color] duration-300',
                            isOpen
                                ? 'border-navy/15 bg-white shadow-[0_24px_50px_-28px_rgba(32,50,106,0.45)]'
                                : 'border-line bg-white hover:border-navy/25'
                        )}>
                        <button
                            type='button'
                            onClick={() => setOpen(isOpen ? '' : subject.name)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className='group relative flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5'>
                            <span
                                aria-hidden='true'
                                className={cn(
                                    'absolute inset-y-0 left-0 w-[3px] origin-top bg-coral transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                    isOpen ? 'scale-y-100' : 'scale-y-0'
                                )}
                            />
                            <span
                                className={cn(
                                    'flex size-11 shrink-0 items-center justify-center rounded-[5px] transition-colors duration-300',
                                    isOpen
                                        ? 'bg-navy text-white'
                                        : 'bg-navy-soft text-navy group-hover:bg-coral-soft group-hover:text-coral'
                                )}>
                                <Icon className='size-5' aria-hidden='true' />
                            </span>
                            <span className='flex min-w-0 flex-1 flex-col'>
                                <span
                                    className={cn(
                                        'font-poppins text-[17px] font-semibold transition-colors duration-300 sm:text-lg',
                                        isOpen ? 'text-navy' : 'text-ink group-hover:text-navy'
                                    )}>
                                    {subject.name}
                                </span>
                                <span className='text-[13px] text-ink-muted'>
                                    {subject.total} {subject.total === 1 ? 'course' : 'courses'}
                                </span>
                            </span>
                            <span
                                className={cn(
                                    'flex size-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,rotate] duration-300',
                                    isOpen
                                        ? 'rotate-180 border-coral bg-coral text-white'
                                        : 'border-line text-navy group-hover:border-navy'
                                )}>
                                <ChevronDown className='size-4' aria-hidden='true' />
                            </span>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen ? (
                                <m.div
                                    id={panelId}
                                    key='panel'
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.45, ease: EASE }}>
                                    <div className='border-t border-line px-3 pt-2 pb-3 sm:px-4'>
                                        <ul className='flex flex-col'>
                                            {subject.courses.map((course, index) => (
                                                <m.li
                                                    key={course.slug}
                                                    initial={{ opacity: 0, x: -14 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{
                                                        duration: 0.4,
                                                        ease: EASE,
                                                        delay: 0.08 + index * 0.06
                                                    }}>
                                                    <Link
                                                        href={course.href}
                                                        className='group/course flex items-center gap-3.5 rounded-[5px] p-2 transition-colors duration-200 hover:bg-surface-soft'>
                                                        <span className='relative size-14 shrink-0 overflow-hidden rounded-[5px] bg-navy-soft'>
                                                            {course.image ? (
                                                                <Image
                                                                    src={course.image.src}
                                                                    alt=''
                                                                    fill
                                                                    sizes='56px'
                                                                    className='object-cover transition-transform duration-500 group-hover/course:scale-110'
                                                                />
                                                            ) : null}
                                                        </span>
                                                        <span className='flex min-w-0 flex-1 flex-col gap-0.5'>
                                                            <span className='line-clamp-1 text-[15px] font-medium text-ink transition-colors duration-200 group-hover/course:text-navy'>
                                                                {course.title}
                                                            </span>
                                                            <span className='flex flex-wrap items-center gap-x-2 text-[13px] text-ink-muted'>
                                                                {course.level ? <span>{course.level}</span> : null}
                                                                {course.level && course.duration ? (
                                                                    <span
                                                                        className='size-1 rounded-full bg-line'
                                                                        aria-hidden='true'
                                                                    />
                                                                ) : null}
                                                                {course.duration ? (
                                                                    <span>{shortDuration(course.duration)}</span>
                                                                ) : null}
                                                            </span>
                                                        </span>
                                                        <ArrowUpRight
                                                            className='size-4 shrink-0 -translate-x-1 text-coral opacity-0 transition-[opacity,translate] duration-200 group-hover/course:translate-x-0 group-hover/course:opacity-100'
                                                            aria-hidden='true'
                                                        />
                                                    </Link>
                                                </m.li>
                                            ))}
                                        </ul>
                                        {subject.total > subject.courses.length ? (
                                            <m.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 0.3, delay: 0.35 }}>
                                                <Link
                                                    href={subject.href}
                                                    className='group/more mt-2 flex items-center justify-between rounded-[5px] bg-navy-soft px-4 py-3 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white'>
                                                    View all {subject.total} {subject.name} courses
                                                    <ArrowRight
                                                        className='size-4 transition-transform duration-200 group-hover/more:translate-x-1'
                                                        aria-hidden='true'
                                                    />
                                                </Link>
                                            </m.div>
                                        ) : null}
                                    </div>
                                </m.div>
                            ) : null}
                        </AnimatePresence>
                    </li>
                );
            })}
        </ul>
    );
}

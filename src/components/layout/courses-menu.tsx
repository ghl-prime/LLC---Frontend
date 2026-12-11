'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';

import { isActivePath } from '@/components/layout/nav-link';
import { SubjectIcon } from '@/lib/subject-icons';
import { cn } from '@/lib/utils';

export interface MenuCourse {
    title: string;
    href: string;
    level: string;
    /** Short duration, e.g. `3 years`. */
    duration: string;
}

export interface MenuSubject {
    name: string;
    count: number;
    href: string;
    /** Study levels with their course counts, most common first. */
    levels: ReadonlyArray<{ name: string; count: number }>;
    /** Photo of one of the subject's courses, shown behind the course list. */
    image?: { src: string; alt: string };
    /** A few courses per level (the menu shows up to `ROWS`; "View all" covers the rest). */
    courses: ReadonlyArray<MenuCourse>;
}

interface CoursesMenuProps {
    label: string;
    href: string;
    subjects: ReadonlyArray<MenuSubject>;
    total: number;
    adviser: { title: string; text: string; cta: { label: string; href: string }; image: { src: string; alt: string } };
    className: string;
}

const ROWS = 5;

/** `Level 4 Diploma` → `L4`; other level names keep a short form. */
function levelBadge(level: string) {
    const number = /level\s*(\d)/i.exec(level)?.[1];
    if (number) return `L${number}`;
    if (/^undergraduate/i.test(level)) return 'UG';
    if (/^postgraduate/i.test(level)) return 'PG';
    if (/apprenticeship/i.test(level)) return 'DA';
    return level;
}
const OPEN_DELAY = 90;
const CLOSE_DELAY = 160;

/**
 * Desktop "Courses" mega menu. The label stays a link to /courses; hovering (or the chevron button, for keyboard
 * and touch) opens a navy panel under the header: subjects on the left, and on the right the active subject's
 * courses over a veiled photo of that subject. Escape, an outside click or navigating closes it.
 */
export function CoursesMenu({ label, href, subjects, total, adviser, className }: CoursesMenuProps) {
    const pathname = usePathname();
    const panelId = useId();
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);

    const subject = subjects[active] ?? subjects[0];
    const rows = subject?.courses.slice(0, ROWS) ?? [];

    const schedule = (next: boolean) => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(next), next ? OPEN_DELAY : CLOSE_DELAY);
    };

    // Close on navigation (reset during render when the path changes, rather than in an effect).
    const [seenPath, setSeenPath] = useState(pathname);
    if (seenPath !== pathname) {
        setSeenPath(pathname);
        setOpen(false);
    }

    // Escape and outside clicks close it.
    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            setOpen(false);
            buttonRef.current?.focus();
        };
        const onPointer = (event: PointerEvent) => {
            if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    // Span the panel from the first to the last main nav link.
    const panelRef = useRef<HTMLDivElement | null>(null);
    useLayoutEffect(() => {
        if (!open) return;
        const place = () => {
            const panel = panelRef.current;
            const nav = wrapRef.current?.closest('nav');
            const parent = panel?.offsetParent;
            if (!panel || !nav || !parent) return;
            const navBox = nav.getBoundingClientRect();
            const parentBox = parent.getBoundingClientRect();
            panel.style.left = `${navBox.left - parentBox.left}px`;
            panel.style.width = `${navBox.width}px`;
        };
        place();
        window.addEventListener('resize', place);
        return () => window.removeEventListener('resize', place);
    }, [open]);

    useEffect(
        () => () => {
            if (timer.current) clearTimeout(timer.current);
        },
        []
    );

    if (!subject) return null;
    const isActive = isActivePath(pathname, href);

    return (
        <div
            ref={wrapRef}
            className='flex items-center self-stretch'
            onPointerEnter={(event) => event.pointerType === 'mouse' && schedule(true)}
            onPointerLeave={(event) => event.pointerType === 'mouse' && schedule(false)}>
            <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(className, isActive || open ? 'text-primary' : 'text-text hover:text-primary')}>
                {label}
            </Link>
            <button
                ref={buttonRef}
                type='button'
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${open ? 'Close' : 'Open'} ${label} menu`}
                onClick={() => setOpen((value) => !value)}
                className='ml-0.5 flex size-6 items-center justify-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                <ChevronDown
                    className={cn('size-4 transition-transform duration-200', open && 'rotate-180 text-primary')}
                    aria-hidden='true'
                />
            </button>

            <div
                id={panelId}
                ref={panelRef}
                aria-hidden={!open}
                inert={!open}
                onClick={(event) => {
                    // Links inside may keep the same path (e.g. /courses?category=…), so close explicitly.
                    if ((event.target as HTMLElement).closest('a')) setOpen(false);
                }}
                className={cn(
                    'pointer-events-none absolute top-full transition-[opacity,translate,visibility] duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
                    open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                )}>
                <div>
                    {/* Flush with the header's bottom edge, so there is no gap for the pointer to fall through. */}
                    <div className='pointer-events-auto'>
                        <div className='rounded-b-lg border border-t-0 border-line bg-surface p-6 text-navy shadow-float'>
                            <div className='flex items-center justify-between gap-6'>
                                <div>
                                    <p className='font-heading text-[17px] font-semibold'>Explore courses</p>
                                    <p className='mt-0.5 text-[13px] text-ink-muted tabular-nums'>
                                        {total} qualifications across {subjects.length} subject areas
                                    </p>
                                </div>
                                <Link
                                    href='/courses'
                                    className='inline-flex h-11 items-center gap-2 rounded-control border border-line px-5 text-[15px] font-semibold text-navy transition-colors duration-150 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                    View all courses
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </div>

                            <div className='mt-5 grid grid-cols-[minmax(0,300px)_minmax(0,1fr)] gap-5'>
                                {/* Subjects */}
                                <ul className='grid content-start gap-1'>
                                    {subjects.map((item, index) => {
                                        const current = index === active;
                                        return (
                                            <li key={item.name}>
                                                <Link
                                                    href={item.href}
                                                    onPointerEnter={() => setActive(index)}
                                                    onFocus={() => setActive(index)}
                                                    aria-current={current ? 'true' : undefined}
                                                    className={cn(
                                                        'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy',
                                                        current
                                                            ? 'bg-navy text-white'
                                                            : 'text-navy hover:bg-navy hover:text-white'
                                                    )}>
                                                    <SubjectIcon
                                                        subject={item.name}
                                                        className='size-[18px] shrink-0'
                                                        aria-hidden='true'
                                                    />
                                                    <span className='min-w-0 flex-1 truncate'>{item.name}</span>
                                                    <ChevronRight className='size-4 shrink-0' aria-hidden='true' />
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>

                                {/* Active subject */}
                                <div className='flex min-h-[380px] min-w-0 flex-col rounded-lg bg-surface-soft p-6'>
                                    <div className='flex items-start gap-3'>
                                        <SubjectIcon
                                            subject={subject.name}
                                            className='mt-0.5 size-5 shrink-0'
                                            aria-hidden='true'
                                        />
                                        <div>
                                            <p className='font-heading text-[17px] leading-6 font-semibold'>
                                                {subject.name}
                                            </p>
                                            <p className='mt-0.5 text-[13px] text-ink-muted tabular-nums'>
                                                {subject.count}{' '}
                                                {subject.count === 1 ? 'qualification' : 'qualifications'}
                                                {', '}
                                                {subject.levels.map((item) => item.name).join(', ')}
                                            </p>
                                        </div>
                                    </div>

                                    <ul
                                        key={subject.name}
                                        className='mt-5 grid grid-cols-1 gap-2 motion-safe:animate-in motion-safe:duration-200 motion-safe:fade-in-0'>
                                        {rows.map((course) => (
                                            <li key={course.href}>
                                                <Link
                                                    href={course.href}
                                                    className='group flex items-center gap-3 rounded-md bg-surface px-3 py-2.5 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy'>
                                                    <span className='shrink-0 rounded-sm bg-navy-soft px-1.5 py-0.5 text-[12px] leading-4 text-navy tabular-nums'>
                                                        {levelBadge(course.level)}
                                                    </span>
                                                    <span className='min-w-0 flex-1 truncate'>{course.title}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href={subject.href}
                                        className='mt-5 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                        Explore {subject.name}
                                        <ArrowRight className='size-4' aria-hidden='true' />
                                    </Link>

                                    <p className='mt-auto pt-5 text-[13px] text-ink-muted'>
                                        {adviser.title}{' '}
                                        <Link
                                            href={adviser.cta.href}
                                            className='font-semibold text-navy underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                            {adviser.cta.label}
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

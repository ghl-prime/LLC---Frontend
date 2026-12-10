'use client';

import { useEffect, useId, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ArrowRight, ArrowUpRight, ChevronDown, Clock3 } from 'lucide-react';

import { Container } from '@/components/layout/container';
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

const ROWS = 6;
const OPEN_DELAY = 90;
const CLOSE_DELAY = 160;

/**
 * Desktop "Courses" mega menu. The label stays a link to /courses; hovering (or the chevron button, for keyboard
 * and touch) opens a panel under the header: subjects on the left, the active subject's courses with study-level
 * filters in the middle, and an adviser card on the right. Escape, an outside click or navigating closes it.
 */
export function CoursesMenu({ label, href, subjects, total, adviser, className }: CoursesMenuProps) {
    const pathname = usePathname();
    const panelId = useId();
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const [level, setLevel] = useState<string | null>(null);

    const subject = subjects[active] ?? subjects[0];
    const rows = (level ? subject.courses.filter((course) => course.level === level) : subject.courses).slice(0, ROWS);
    const levelCount = level ? (subject.levels.find((item) => item.name === level)?.count ?? 0) : subject.count;
    const viewAllHref = level
        ? `/courses?${new URLSearchParams({ category: subject.name, level })}#directory`
        : subject.href;

    const schedule = (next: boolean) => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(next), next ? OPEN_DELAY : CLOSE_DELAY);
    };
    const pick = (index: number) => {
        setActive(index);
        setLevel(null);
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
                className={cn(className, isActive || open ? 'text-coral' : 'text-text hover:text-coral')}>
                {label}
            </Link>
            <button
                ref={buttonRef}
                type='button'
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${open ? 'Close' : 'Open'} ${label} menu`}
                onClick={() => setOpen((value) => !value)}
                className='ml-0.5 flex size-6 items-center justify-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                <ChevronDown
                    className={cn('size-4 transition-transform duration-200', open && 'rotate-180 text-coral')}
                    aria-hidden='true'
                />
            </button>

            <div
                id={panelId}
                aria-hidden={!open}
                inert={!open}
                onClick={(event) => {
                    // Links inside may keep the same path (e.g. /courses?category=…), so close explicitly.
                    if ((event.target as HTMLElement).closest('a')) setOpen(false);
                }}
                className={cn(
                    'pointer-events-none absolute inset-x-0 top-full transition-[opacity,translate,visibility] duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
                    open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                )}>
                <Container size='wide'>
                    {/* The top padding bridges the gap under the header so the pointer never "leaves" the menu. */}
                    <div className='pointer-events-auto pt-2'>
                        <div className='overflow-hidden rounded-[5px] border border-line bg-surface shadow-[0_24px_60px_-24px_rgba(32,50,106,0.35)]'>
                            <div className='grid grid-cols-[288px_minmax(0,1fr)_232px]'>
                                {/* Subjects: the active row is white and runs into the course column. */}
                                <ul className='grid content-start gap-0.5 bg-surface-soft py-4 pl-3'>
                                    {subjects.map((item, index) => {
                                        const current = index === active;
                                        return (
                                            <li key={item.name}>
                                                <Link
                                                    href={item.href}
                                                    onPointerEnter={() => pick(index)}
                                                    onFocus={() => pick(index)}
                                                    aria-current={current ? 'true' : undefined}
                                                    className={cn(
                                                        'flex items-center gap-3 rounded-l-[5px] py-2.5 pr-5 pl-3 text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none focus-visible:ring-inset',
                                                        current
                                                            ? 'bg-surface font-semibold text-navy'
                                                            : 'text-ink hover:text-navy'
                                                    )}>
                                                    <SubjectIcon
                                                        subject={item.name}
                                                        className={cn(
                                                            'size-[18px] shrink-0 transition-colors duration-150',
                                                            current ? 'text-coral' : 'text-ink-muted'
                                                        )}
                                                        aria-hidden='true'
                                                    />
                                                    <span className='min-w-0 flex-1 truncate'>{item.name}</span>
                                                    <span
                                                        className={cn(
                                                            'text-xs font-normal tabular-nums',
                                                            current ? 'text-coral' : 'text-ink-muted/70'
                                                        )}>
                                                        {item.count}
                                                    </span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>

                                {/* Active subject */}
                                <div className='flex min-w-0 flex-col px-8 pt-6 pb-5'>
                                    <div className='flex items-end justify-between gap-6 border-b border-line'>
                                        <div className='min-w-0 pb-3'>
                                            <p className='font-heading text-xl leading-tight font-semibold text-navy'>
                                                {subject.name}
                                            </p>
                                            {subject.levels.length > 1 ? (
                                                <div
                                                    role='group'
                                                    aria-label='Filter by study level'
                                                    className='mt-3 -mb-3 flex [scrollbar-width:none] gap-x-5 overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] pr-8'>
                                                    {[
                                                        { name: null, label: 'All levels', count: subject.count },
                                                        ...subject.levels.map((item) => ({
                                                            name: item.name,
                                                            label: item.name,
                                                            count: item.count
                                                        }))
                                                    ].map((chip) => {
                                                        const selected = level === chip.name;
                                                        return (
                                                            <button
                                                                key={chip.label}
                                                                type='button'
                                                                aria-pressed={selected}
                                                                onClick={() => setLevel(chip.name)}
                                                                className={cn(
                                                                    'relative shrink-0 pb-3 text-[13px] whitespace-nowrap transition-colors duration-150 focus-visible:text-coral focus-visible:outline-none',
                                                                    selected
                                                                        ? 'font-semibold text-navy'
                                                                        : 'text-ink-muted hover:text-navy'
                                                                )}>
                                                                {chip.label}{' '}
                                                                <span className='text-ink-muted/80 tabular-nums'>
                                                                    {chip.count}
                                                                </span>
                                                                <span
                                                                    aria-hidden='true'
                                                                    className={cn(
                                                                        'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-coral transition-transform duration-200',
                                                                        selected ? 'scale-x-100' : 'scale-x-0'
                                                                    )}
                                                                />
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <p className='mt-1 text-sm text-ink-muted tabular-nums'>
                                                    {subject.count} {subject.count === 1 ? 'course' : 'courses'}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <ul
                                        key={`${subject.name}-${level ?? 'all'}`}
                                        className='mt-2 grid grid-cols-2 gap-x-4 motion-safe:animate-in motion-safe:duration-200 motion-safe:fade-in-0'>
                                        {rows.map((course) => (
                                            <li key={course.href}>
                                                <Link
                                                    href={course.href}
                                                    className='group/item -mx-3 flex items-center gap-3 rounded-[5px] px-3 py-2.5 transition-colors duration-150 hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                                    <span className='min-w-0 flex-1'>
                                                        <span className='block truncate text-sm font-medium text-navy'>
                                                            {course.title}
                                                        </span>
                                                        <span className='mt-0.5 flex items-center gap-1.5 overflow-hidden text-xs whitespace-nowrap text-ink-muted'>
                                                            {course.level}
                                                            {course.duration ? (
                                                                <>
                                                                    <span
                                                                        aria-hidden='true'
                                                                        className='size-[3px] rounded-full bg-line'
                                                                    />
                                                                    <Clock3 className='size-3' aria-hidden='true' />
                                                                    {course.duration}
                                                                </>
                                                            ) : null}
                                                        </span>
                                                    </span>
                                                    <ArrowUpRight
                                                        className='size-4 shrink-0 text-coral opacity-0 transition-[opacity,translate] duration-150 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100'
                                                        aria-hidden='true'
                                                    />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href={viewAllHref}
                                        className='group/item mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-sm font-semibold text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                        View all {levelCount} {level ? `${level} ` : ''}
                                        {levelCount === 1 ? 'course' : 'courses'}
                                        <ArrowRight
                                            className='size-4 transition-transform duration-150 group-hover/item:translate-x-0.5'
                                            aria-hidden='true'
                                        />
                                    </Link>
                                </div>

                                {/* Adviser */}
                                <aside className='flex flex-col border-l border-line p-4'>
                                    <div className='relative min-h-40 flex-1 overflow-hidden rounded-[5px]'>
                                        <Image
                                            src={adviser.image.src}
                                            alt={adviser.image.alt}
                                            fill
                                            sizes='200px'
                                            className='object-cover object-[center_35%]'
                                        />
                                    </div>
                                    <p className='mt-4 font-heading text-base font-semibold text-navy'>
                                        {adviser.title}
                                    </p>
                                    <p className='mt-1 text-[13px] leading-relaxed text-ink-muted'>{adviser.text}</p>
                                    <Link
                                        href={adviser.cta.href}
                                        className='btn-premium mt-4 inline-flex h-10 w-full items-center justify-center rounded-[5px] bg-navy text-sm font-semibold text-white [--btn-fill:var(--color-coral)]'>
                                        {adviser.cta.label}
                                    </Link>
                                </aside>
                            </div>

                            <div className='flex items-center justify-between border-t border-line bg-surface-soft px-6 py-3 text-sm'>
                                <span className='text-ink-muted tabular-nums'>
                                    {total} courses across {subjects.length} subject areas
                                </span>
                                <Link
                                    href='/courses'
                                    className='group/item inline-flex items-center gap-1.5 font-semibold text-navy hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                    Browse all courses
                                    <ArrowRight
                                        className='size-4 transition-transform duration-150 group-hover/item:translate-x-0.5'
                                        aria-hidden='true'
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    );
}

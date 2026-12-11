'use client';

import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowLeft, ArrowRight, Check, Compass, FileCheck2, FileText, MessagesSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const TAB_ICONS = [Compass, FileText, FileCheck2, MessagesSquare];
/** Time each stage stays open before the next tab opens on its own. */
const STAGE_MS = 8000;

export interface WhyStage {
    title: string;
    label: string;
    caption: string;
    text: string;
    time: string;
    items: ReadonlyArray<string>;
    photo: { src: string; alt: string; position?: string };
    /** Extra detail for the stage, from the Services page copy. */
    highlights?: ReadonlyArray<{ title: string; text?: string }>;
    more?: { label: string; href: string };
}

export interface WhySubject {
    category: string;
    career: string;
    course?: { title: string; level: string; href: string };
}

interface WhyChooseTabsProps {
    stages: ReadonlyArray<WhyStage>;
    subjects: ReadonlyArray<WhySubject>;
    cta: { label: string; href: string };
    coursesHref: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Stage runway (four tabs) over a spotlight bento: a photo panel and a detail panel that swap sides on every other
 * stage. Stage one carries a live subject picker that names a real course and career. The next stage opens on its own
 * every few seconds; it pauses on hover, focus, off screen and for reduced motion.
 */
export function WhyChooseTabs({ stages, subjects, cta, coursesHref }: WhyChooseTabsProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(1);
    const [subject, setSubject] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(true);
    const [touched, setTouched] = useState(false);

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setReducedMotion(query.matches);
        sync();
        query.addEventListener('change', sync);
        const node = rootRef.current;
        const observer = new IntersectionObserver(([entry]) => setOnScreen(Boolean(entry?.isIntersecting)), {
            threshold: 0.35
        });
        if (node) observer.observe(node);
        return () => {
            query.removeEventListener('change', sync);
            observer.disconnect();
        };
    }, []);

    const total = stages.length;
    const stage = stages[active];
    // Autoplay stops for good once the visitor picks a stage themselves.
    const running = !reducedMotion && !touched && !hovered && !focused && onScreen;

    // Auto-advance: the next stage opens after STAGE_MS while running (restarts if paused).
    useEffect(() => {
        if (!running) return;
        const timer = window.setTimeout(() => {
            setDirection(1);
            setActive((value) => (value + 1) % total);
        }, STAGE_MS);
        return () => window.clearTimeout(timer);
    }, [running, active, total]);

    const open = (index: number, dir: number) => {
        setDirection(dir);
        setActive((index + total) % total);
    };
    const choose = (index: number) => {
        setTouched(true);
        open(index, index >= active ? 1 : -1);
    };
    const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let next: number | null = null;
        if (event.key in keys) next = (index + (keys[event.key] ?? 0) + total) % total;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = total - 1;
        if (next === null) return;
        event.preventDefault();
        choose(next);
        tabRefs.current[next]?.focus();
    };

    if (!stage) return null;
    const swapped = active % 2 === 1;
    const picked = subjects[subject];
    const motion = { '--review-dir': direction } as CSSProperties;

    return (
        <div
            ref={rootRef}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
            }}
            className='rounded-xl border border-line bg-surface-soft p-3 md:p-4'>
            {/* Runway tabs */}
            <div role='tablist' aria-label='Your journey with LLC' className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
                {stages.map((item, index) => {
                    const Icon = TAB_ICONS[index % TAB_ICONS.length] ?? Compass;
                    const current = index === active;
                    return (
                        <button
                            key={item.title}
                            ref={(node) => {
                                tabRefs.current[index] = node;
                            }}
                            type='button'
                            role='tab'
                            id={`why-tab-${index}`}
                            aria-selected={current}
                            aria-controls='why-panel'
                            tabIndex={current ? 0 : -1}
                            onClick={() => choose(index)}
                            onKeyDown={(event) => onTabKey(event, index)}
                            className={cn(
                                'relative overflow-hidden rounded-lg border p-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                current
                                    ? 'border-navy bg-navy text-white'
                                    : 'border-line bg-surface text-navy hover:border-navy'
                            )}>
                            <span className='flex items-center justify-between gap-2'>
                                <span
                                    className={cn(
                                        'rounded-md px-2 py-0.5 text-[12px] font-bold whitespace-nowrap tabular-nums transition-colors duration-300',
                                        current ? 'bg-coral text-white' : 'bg-coral-soft text-coral'
                                    )}>
                                    {pad(index + 1)} · {item.time}
                                </span>
                                <Icon
                                    className={cn('size-5 shrink-0', current ? 'text-white' : 'text-navy')}
                                    aria-hidden='true'
                                />
                            </span>
                            <span className='mt-3 block font-heading text-[16px] leading-snug font-bold'>
                                {item.label}
                            </span>
                            <span
                                className={cn(
                                    'mt-0.5 block text-[13px] leading-snug',
                                    current ? 'text-on-dark-muted' : 'text-ink-muted'
                                )}>
                                {item.caption}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Spotlight */}
            <div
                id='why-panel'
                role='tabpanel'
                aria-labelledby={`why-tab-${active}`}
                className='mt-3 grid grid-cols-1 items-stretch gap-3 md:mt-4 md:gap-4 lg:grid-cols-12'>
                {/* Photo panel: fills the box edge to edge; each photo's focal point keeps heads in frame. */}
                <div
                    key={stage.photo.src}
                    className={cn(
                        'relative min-h-[340px] overflow-hidden rounded-lg bg-navy-dark sm:min-h-[420px] lg:col-span-5 lg:min-h-0',
                        swapped && 'lg:order-2'
                    )}>
                    <Image
                        src={stage.photo.src}
                        alt={stage.photo.alt}
                        fill
                        sizes='(min-width: 1024px) 40vw, 100vw'
                        style={{ objectPosition: stage.photo.position ?? '50% 30%' }}
                        className='animate-in object-cover duration-700 fade-in-0 zoom-in-105 motion-reduce:animate-none'
                    />
                </div>

                {/* Detail panel */}
                <div
                    className={cn(
                        'flex flex-col justify-between rounded-lg border border-line bg-surface p-5 md:p-7 lg:col-span-7',
                        swapped && 'lg:order-1'
                    )}>
                    <div key={active} style={motion} className='animate-review-in'>
                        <div className='flex flex-wrap items-center justify-between gap-2'>
                            <span className='rounded-md bg-coral px-2.5 py-1 text-[13px] font-bold text-white tabular-nums'>
                                Stage {pad(active + 1)} of {pad(total)} · {stage.time}
                            </span>
                            <span className='text-[13px] font-semibold text-ink-muted'>Free student support</span>
                        </div>
                        <h3 className='mt-3 font-heading text-[22px] leading-tight font-bold text-navy md:text-[24px]'>
                            {stage.title}
                        </h3>
                        <p className='mt-1.5 max-w-[60ch] text-[16px] leading-relaxed text-ink-muted'>{stage.text}</p>

                        {active === 0 && picked ? (
                            <div className='mt-5 rounded-md border border-line p-3'>
                                <div className='flex flex-wrap gap-1.5' role='group' aria-label='Pick a subject'>
                                    {subjects.map((item, index) => (
                                        <button
                                            key={item.category}
                                            type='button'
                                            aria-pressed={index === subject}
                                            onClick={() => {
                                                setTouched(true);
                                                setSubject(index);
                                            }}
                                            className={cn(
                                                'rounded-md border px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                                index === subject
                                                    ? 'border-coral bg-coral text-white'
                                                    : 'border-line bg-surface text-navy hover:border-navy'
                                            )}>
                                            {item.category}
                                        </button>
                                    ))}
                                </div>
                                <div className='mt-3 flex items-center justify-between gap-3 rounded-md bg-surface-soft px-3 py-2.5'>
                                    <span className='min-w-0'>
                                        <span className='block truncate text-[13px] text-ink-muted'>
                                            I want to become a {picked.career}
                                        </span>
                                        <span className='block truncate text-[15px] font-semibold text-navy'>
                                            {picked.course
                                                ? `${picked.course.title} · ${picked.course.level}`
                                                : `${picked.category} courses`}
                                        </span>
                                    </span>
                                    <Link
                                        href={picked.course?.href ?? coursesHref}
                                        className='inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold whitespace-nowrap text-navy underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                        {picked.course ? 'View course' : 'Browse'}
                                        <ArrowRight className='size-4' aria-hidden='true' />
                                    </Link>
                                </div>
                            </div>
                        ) : null}

                        {stage.highlights?.length ? (
                            <ul
                                className={cn(
                                    'mt-5 grid grid-cols-1 gap-2',
                                    stage.highlights.some((item) => item.text) ? 'sm:grid-cols-2' : ''
                                )}>
                                {stage.highlights.map((item, index) => (
                                    <li
                                        key={item.title}
                                        style={{ animationDelay: `${80 + index * 60}ms` }}
                                        className={cn(
                                            'flex animate-in gap-3 rounded-md border border-line px-3.5 py-3 fade-in-0 fill-mode-both slide-in-from-bottom-1 motion-reduce:animate-none',
                                            stage.highlights?.length === 3 &&
                                                item.text &&
                                                index === 2 &&
                                                'sm:col-span-2'
                                        )}>
                                        <span className='font-heading text-[14px] font-bold text-crimson tabular-nums'>
                                            {pad(index + 1)}
                                        </span>
                                        <span className='min-w-0'>
                                            <span className='block text-[15px] leading-snug font-semibold text-navy'>
                                                {item.title}
                                            </span>
                                            {item.text ? (
                                                <span className='mt-0.5 block text-[14px] leading-snug text-ink-muted'>
                                                    {item.text}
                                                </span>
                                            ) : null}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : null}

                        <div className='mt-5 border-t border-line pt-4'>
                            <div className='flex flex-wrap items-center justify-between gap-2'>
                                <p className='text-[13px] font-semibold text-ink-muted'>What we do together</p>
                                {stage.more ? (
                                    <Link
                                        href={stage.more.href}
                                        className='inline-flex items-center gap-1 text-[14px] font-semibold text-navy underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                        {stage.more.label}
                                        <ArrowRight className='size-4' aria-hidden='true' />
                                    </Link>
                                ) : null}
                            </div>
                            <ul className='mt-2.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap'>
                                {stage.items.map((item, index) => (
                                    <li
                                        key={item}
                                        style={{ animationDelay: `${120 + index * 70}ms` }}
                                        className='flex animate-in items-center gap-2 rounded-md bg-surface-soft py-2 pr-3.5 pl-2.5 whitespace-nowrap fade-in-0 fill-mode-both slide-in-from-bottom-1 motion-reduce:animate-none'>
                                        <span className='flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-white'>
                                            <Check className='size-3' strokeWidth={3} aria-hidden='true' />
                                        </span>
                                        <span className='text-[15px] font-semibold text-navy'>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5'>
                        <div className='flex items-center gap-2'>
                            <button
                                type='button'
                                onClick={() => choose(active - 1)}
                                aria-label='Previous stage'
                                className='flex size-11 items-center justify-center rounded-md border border-line text-navy transition-colors duration-200 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                <ArrowLeft className='size-4' aria-hidden='true' />
                            </button>
                            <button
                                type='button'
                                onClick={() => choose(active + 1)}
                                aria-label='Next stage'
                                className='flex size-11 items-center justify-center rounded-md border border-line text-navy transition-colors duration-200 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </button>
                            <span className='ml-1 text-[13px] font-medium text-ink-muted tabular-nums'>
                                {pad(active + 1)} / {pad(total)}
                            </span>
                        </div>
                        <Button asChild variant='primary' size='cta'>
                            <Link href={cta.href}>
                                {cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';

import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import Link from 'next/link';

import {
    AnimatePresence,
    m,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform
} from 'framer-motion';
import { Check, Flag, GraduationCap, Sparkles } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface JourneyCourse {
    slug: string;
    title: string;
    href: string;
    level: string;
    category: string;
    duration?: string;
}

export interface JourneyPlannerProps {
    title: string;
    intro: { before: string; link: { label: string; href: string }; after: string };
    steps: ReadonlyArray<string>;
    stepDetails: ReadonlyArray<string>;
    stepTimes: Record<string, ReadonlyArray<string>>;
    degrees: ReadonlyArray<string>;
    careers: ReadonlyArray<{ category: string; career: string }>;
    courses: ReadonlyArray<JourneyCourse>;
    labels: { degree: string; career: string; success: string; cta: string; fallbackHref: string };
    /** Right-hand column (crest + KPI cards), rendered on the server. */
    children: ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;
/** Scroll range (0–1 of the pinned section) over which the student walks from the first step to the destination. */
const WALK: [number, number] = [0.1, 0.82];

/** Illustrated student: mortarboard, coral jumper, navy backpack; legs stride while walking. */
function Student({ walking }: { walking: boolean }) {
    return (
        <svg
            viewBox='0 0 48 64'
            className='h-[84px] w-[63px] overflow-visible drop-shadow-[0_8px_10px_rgba(32,50,106,0.25)]'
            aria-hidden='true'>
            {/* legs */}
            <g className={cn('origin-[24px_44px]', walking && 'animate-stride')}>
                <rect x='19' y='43' width='5' height='15' rx='2.5' fill='#18275a' />
                <rect x='17.5' y='55' width='8' height='4' rx='2' fill='#0f1838' />
            </g>
            <g className={cn('origin-[24px_44px]', walking && 'animate-stride-reverse')}>
                <rect x='25' y='43' width='5' height='15' rx='2.5' fill='#20326a' />
                <rect x='24' y='55' width='8' height='4' rx='2' fill='#0f1838' />
            </g>
            {/* backpack */}
            <rect x='11' y='27' width='10' height='15' rx='3' fill='#20326a' />
            {/* body */}
            <rect x='15' y='25' width='19' height='21' rx='6' fill='#ff6575' />
            <rect x='31' y='28' width='4' height='12' rx='2' fill='#f1c7a3' />
            {/* head */}
            <circle cx='24.5' cy='16' r='8' fill='#f1c7a3' />
            <path d='M16.5 15c0-5 3.6-8 8-8s8 3 8 7c-2.5-1.6-6-2.2-9-1.2-2.4.8-4.6 1.6-7 2.2Z' fill='#2b1d16' />
            <circle cx='27.5' cy='16.5' r='1' fill='#2b1d16' />
            {/* mortarboard */}
            <path d='M24.5 2 37 7.5 24.5 12 12 7.5Z' fill='#111827' />
            <rect x='19' y='8' width='11' height='4' rx='1' fill='#111827' />
            <path d='M36 8v6' stroke='#ff6575' strokeWidth='1.4' strokeLinecap='round' />
            <circle cx='36' cy='14.5' r='1.4' fill='#ff6575' />
        </svg>
    );
}

/** 14 sparks fired outward from the destination flag when the journey completes. */
function SuccessBurst() {
    return (
        <span aria-hidden='true' className='pointer-events-none absolute top-1/2 left-1/2'>
            {Array.from({ length: 14 }, (_, index) => {
                const angle = (index / 14) * Math.PI * 2;
                const distance = 46 + (index % 3) * 14;
                return (
                    <m.span
                        key={index}
                        className={cn(
                            'absolute size-2 -translate-1/2 rounded-full',
                            index % 3 === 0 ? 'bg-navy' : index % 3 === 1 ? 'bg-coral' : 'bg-amber-300'
                        )}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{
                            x: Math.cos(angle) * distance,
                            y: Math.sin(angle) * distance,
                            opacity: 0,
                            scale: 0.4
                        }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                );
            })}
        </span>
    );
}

/**
 * Scroll-driven journey: the section pins (lg) while the student walks the four support steps to the destination
 * built from the chosen degree and career. Each passed step ticks over; the destination fires a success burst and
 * reveals the matching course.
 */
export function JourneyPlanner({
    title,
    intro,
    steps,
    stepDetails,
    stepTimes,
    degrees,
    careers,
    courses,
    labels,
    children
}: JourneyPlannerProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const [degree, setDegree] = useState(degrees[0] ?? '');
    const [category, setCategory] = useState(careers[0]?.category ?? '');
    const [x, setX] = useState(0);
    const [walking, setWalking] = useState(false);
    const walkTimer = useRef<number>(undefined);

    const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] });
    const walk = useTransform(scrollYProgress, WALK, [0, 1], { clamp: true });
    const smooth = useSpring(walk, { stiffness: 140, damping: 26, mass: 0.4 });
    const left = useTransform(smooth, (value) => `${value * 100}%`);

    useMotionValueEvent(smooth, 'change', (value) => {
        setX(value);
        setWalking(true);
        window.clearTimeout(walkTimer.current);
        walkTimer.current = window.setTimeout(() => setWalking(false), 160);
    });
    useEffect(() => () => window.clearTimeout(walkTimer.current), []);

    /** New choices restart the walk: scroll back to the top of the pinned section so the student starts again. */
    const restart = () => {
        const outer = outerRef.current;
        if (!outer) return;
        const top = outer.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > top + 4) window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    const done = x >= 0.985;
    const active = Math.min(steps.length - 1, Math.floor(x * steps.length + 0.02));
    const times = stepTimes[degree] ?? stepTimes.default ?? [];
    const career = careers.find((item) => item.category === category)?.career ?? '';
    const destination = useMemo(
        () =>
            courses.find((course) => course.level === degree && course.category === category) ??
            courses.find((course) => course.category === category),
        [courses, degree, category]
    );

    const select =
        'h-11 w-full appearance-none rounded-[5px] border border-line bg-white bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 fill=%27none%27 stroke=%2720326a%27 stroke-width=%272%27%3E%3Cpath d=%27m2 4 4 4 4-4%27/%3E%3C/svg%3E")] bg-[length:12px] bg-[right_14px_center] bg-no-repeat pr-10 pl-4 text-[15px] font-medium text-navy transition-colors duration-200 hover:border-navy/40 focus-visible:border-coral focus-visible:outline-none [&>option]:text-ink';

    return (
        <div ref={outerRef} className='relative lg:h-[300vh]'>
            <div className='lg:sticky lg:top-[68px] lg:flex lg:h-[calc(100vh-68px)] lg:items-center'>
                <div className='mx-auto grid w-full max-w-[1260px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14 lg:py-10'>
                    <div className='flex min-w-0 flex-col'>
                        <h2 className='font-poppins text-3xl font-semibold text-ink lg:text-[40px] lg:leading-tight'>
                            {title}
                        </h2>
                        <p className='mt-4 max-w-[620px] text-[15px] leading-7 text-ink-muted'>
                            {intro.before}
                            <Link
                                href={intro.link.href}
                                className='font-medium text-navy underline decoration-coral decoration-2 underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                {intro.link.label}
                            </Link>
                            {intro.after}
                        </p>

                        {/* Route planner */}
                        <div className='mt-7 grid gap-3 sm:grid-cols-2'>
                            <label className='flex flex-col gap-1.5'>
                                <span className='text-[13px] font-medium text-ink-muted'>{labels.degree}</span>
                                <select
                                    value={degree}
                                    onChange={(event) => {
                                        setDegree(event.target.value);
                                        restart();
                                    }}
                                    className={select}>
                                    {degrees.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </label>
                            <label className='flex flex-col gap-1.5'>
                                <span className='text-[13px] font-medium text-ink-muted'>{labels.career}</span>
                                <select
                                    value={category}
                                    onChange={(event) => {
                                        setCategory(event.target.value);
                                        restart();
                                    }}
                                    className={select}>
                                    {careers.map((item) => (
                                        <option key={item.category} value={item.category}>
                                            {item.career}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        {/* Track */}
                        <div className='relative mt-32 pr-6'>
                            <div className='relative h-[3px] rounded-full bg-line'>
                                <m.div
                                    className='absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-coral/70 to-coral'
                                    style={{ width: left }}
                                />
                                {[...steps, 'destination'].map((step, index) => {
                                    const at = index / steps.length;
                                    const isDestination = index === steps.length;
                                    const passed = isDestination ? done : x > at + 0.02 || done;
                                    const current = !isDestination && !done && index === active;
                                    return (
                                        <span
                                            key={step}
                                            className='absolute top-1/2 -translate-x-1/2 -translate-y-1/2'
                                            style={{ left: `${at * 100}%` }}>
                                            <span
                                                className={cn(
                                                    'relative flex items-center justify-center rounded-full border-2 transition-[background-color,border-color,scale] duration-500',
                                                    isDestination ? 'size-10' : 'size-8',
                                                    passed
                                                        ? 'border-coral bg-coral text-white'
                                                        : current
                                                          ? 'scale-110 border-coral bg-white text-coral'
                                                          : 'border-line bg-white text-ink-muted'
                                                )}>
                                                {isDestination ? (
                                                    done ? (
                                                        <GraduationCap className='size-5' aria-hidden='true' />
                                                    ) : (
                                                        <Flag className='size-4' aria-hidden='true' />
                                                    )
                                                ) : passed ? (
                                                    <Check className='size-4' strokeWidth={3} aria-hidden='true' />
                                                ) : (
                                                    <span className='text-xs font-semibold tabular-nums'>
                                                        {index + 1}
                                                    </span>
                                                )}
                                                {current && !reduceMotion ? (
                                                    <span className='absolute inset-0 animate-ping rounded-full border-2 border-coral/60' />
                                                ) : null}
                                                <AnimatePresence>
                                                    {isDestination && done && !reduceMotion ? <SuccessBurst /> : null}
                                                </AnimatePresence>
                                            </span>
                                        </span>
                                    );
                                })}
                                <m.span
                                    className='absolute bottom-3 -translate-x-1/2'
                                    style={{ left }}
                                    animate={walking && !reduceMotion ? { y: [0, -3, 0] } : { y: 0 }}
                                    transition={{ duration: 0.32, repeat: walking ? Infinity : 0 }}>
                                    <Student walking={walking && !reduceMotion} />
                                </m.span>
                            </div>
                            <div className='relative mt-6 hidden h-9 text-[12px] leading-snug sm:block'>
                                {[...steps, career].map((label, index) => {
                                    const isDestination = index === steps.length;
                                    const at = (index / steps.length) * 100;
                                    return (
                                        <span
                                            key={`${label}-${index}`}
                                            className={cn(
                                                'absolute top-0 w-[120px] transition-colors duration-300',
                                                index === 0
                                                    ? 'text-left'
                                                    : isDestination
                                                      ? '-translate-x-full text-right'
                                                      : '-translate-x-1/2 text-center',
                                                isDestination
                                                    ? done
                                                        ? 'font-semibold text-coral'
                                                        : 'text-ink-muted'
                                                    : index === active && !done
                                                      ? 'font-semibold text-navy'
                                                      : index < active || done
                                                        ? 'text-ink'
                                                        : 'text-ink-muted'
                                            )}
                                            style={{
                                                left:
                                                    index === 0
                                                        ? '-16px'
                                                        : isDestination
                                                          ? 'calc(100% + 20px)'
                                                          : `${at}%`
                                            }}>
                                            {label}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Step / destination card */}
                        <div className='relative mt-8 min-h-[132px]'>
                            <AnimatePresence mode='wait'>
                                {done ? (
                                    <m.div
                                        key='done'
                                        initial={{ opacity: 0, y: 16, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.5, ease: EASE }}
                                        className='flex flex-col gap-4 rounded-[5px] border border-coral/30 bg-coral-soft p-5 text-ink shadow-[0_30px_60px_-30px_rgba(255,101,117,0.6)] sm:flex-row sm:items-center sm:justify-between'>
                                        <div className='flex items-start gap-4'>
                                            <span className='flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-coral text-white'>
                                                <Sparkles className='size-5' aria-hidden='true' />
                                            </span>
                                            <div>
                                                <p className='text-[13px] font-semibold text-coral'>{labels.success}</p>
                                                <p className='mt-0.5 font-poppins text-lg leading-snug font-semibold text-navy'>
                                                    {degree} → {career}
                                                </p>
                                                {destination ? (
                                                    <p className='mt-1 line-clamp-1 text-sm text-ink-muted'>
                                                        {destination.title}
                                                        {destination.duration ? `, ${destination.duration}` : ''}
                                                    </p>
                                                ) : null}
                                            </div>
                                        </div>
                                        <Link
                                            href={destination?.href ?? labels.fallbackHref}
                                            className='btn-premium inline-flex h-11 shrink-0 items-center justify-center rounded-[5px] bg-coral px-5 text-sm font-semibold text-white'>
                                            {labels.cta}
                                        </Link>
                                    </m.div>
                                ) : (
                                    <m.div
                                        key={active}
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -24 }}
                                        transition={{ duration: 0.4, ease: EASE }}
                                        className='flex items-start gap-4 rounded-[5px] border border-line bg-surface-soft p-5'>
                                        <span className='font-poppins text-3xl leading-none font-semibold text-coral tabular-nums'>
                                            {String(active + 1).padStart(2, '0')}
                                        </span>
                                        <div className='flex-1'>
                                            <p className='font-poppins text-lg font-semibold text-navy'>
                                                {steps[active]}
                                            </p>
                                            <p className='mt-1 text-sm leading-6 text-ink-muted'>
                                                {stepDetails[active]}
                                            </p>
                                        </div>
                                        {times[active] ? (
                                            <span className='shrink-0 rounded-[5px] bg-navy px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-white'>
                                                ≈ {times[active]}
                                            </span>
                                        ) : null}
                                    </m.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <p className='mt-3 hidden text-xs text-ink-muted lg:block'>Scroll to walk the journey</p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}

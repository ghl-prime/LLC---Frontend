'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { AnimatePresence, m, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Flag } from 'lucide-react';

import { EASE_OUT } from '@/components/motion';
import { cn } from '@/lib/utils';

/** Autoplay dwell per station once the planner scrolls into view; any interaction hands control to the user. */
const AUTOPLAY_MS = 3200;
/** Scroll distance (px) per station while the section is pinned. */
const PIN_STEP_PX = 420;

gsap.registerPlugin(ScrollTrigger);

export interface PlannerCourse {
    title: string;
    href: string;
    level: string;
    category: string;
}

export interface WhyChoosePlannerProps {
    steps: ReadonlyArray<{ title: string; text: string; items: ReadonlyArray<string> }>;
    /** Duration per step for each study level (`default` when the level has no row). */
    stepTimes: Record<string, ReadonlyArray<string>>;
    degrees: ReadonlyArray<string>;
    careers: ReadonlyArray<{ category: string; career: string }>;
    courses: ReadonlyArray<PlannerCourse>;
    goal: { titlePrefix: string; text: string; time: string; items: ReadonlyArray<string> };
    labels: { degree: string; career: string; courseCta: string; fallbackHref: string };
}

function Select({
    label,
    value,
    onChange,
    children
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    children: ReactNode;
}) {
    return (
        <label className='flex flex-[1_1_220px] flex-col gap-2 text-sm font-medium text-ink-muted'>
            {label}
            <span className='relative block'>
                <select
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className='h-12 w-full cursor-pointer appearance-none rounded-[8px] border border-[#CDD2DF] bg-white pr-11 pl-4 text-base font-medium text-navy transition-colors duration-150 hover:border-navy/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'>
                    {children}
                </select>
                <ChevronDown
                    className='pointer-events-none absolute top-4 right-4 size-4 text-ink-muted'
                    aria-hidden='true'
                />
            </span>
        </label>
    );
}

/**
 * Interactive journey: pick a study level and a career, then step through the four support stations to the goal.
 * On desktop the section pins and scrolling walks the journey: a coral traveller glides along the route station by
 * station while each detail card slides in. Elsewhere it autoplays on first view until the user clicks or selects.
 */
export function WhyChoosePlanner({ steps, stepTimes, degrees, careers, courses, goal, labels }: WhyChoosePlannerProps) {
    const [step, setStep] = useState(0);
    const [degree, setDegree] = useState(degrees[0] ?? '');
    const [category, setCategory] = useState(careers[0]?.category ?? '');
    const [autoplay, setAutoplay] = useState(true);
    const [pinned, setPinned] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const inView = useInView(rootRef, { amount: 0.45 });
    const reduce = useReducedMotion();

    const career = careers.find((item) => item.category === category)?.career ?? '';
    const times = stepTimes[degree] ?? stepTimes.default ?? [];
    const course =
        courses.find((item) => item.level === degree && item.category === category) ??
        courses.find((item) => item.category === category);

    const stations = [
        ...steps.map((item, index) => ({
            label: item.title,
            title: item.title,
            text: item.text,
            items: item.items,
            time: times[index] ?? ''
        })),
        {
            label: career,
            title: `${goal.titlePrefix}${career}`,
            text: goal.text.replace('{level}', degree.toLowerCase()).replace('{career}', career),
            items: goal.items,
            time: goal.time
        }
    ];
    const last = stations.length - 1;
    const current = stations[step];
    const atGoal = step === last;
    const playing = autoplay && !pinned && inView && !reduce && !atGoal;

    // Desktop with room for the card: pin the section and let scrolling walk the journey station by station.
    // Desktop with room for the card: hold the section in place with CSS sticky and let scrolling walk the journey.
    // Sticky + a taller React-owned wrapper (no GSAP `pin`, which reparents the section into a pin-spacer and breaks
    // React's unmount with "removeChild ... not a child of this node").
    useEffect(() => {
        const section = rootRef.current?.closest('section');
        const track = section?.parentElement;
        if (!section || !track?.hasAttribute('data-pin-track') || reduce) return;
        const media = gsap.matchMedia();
        media.add('(min-width: 1024px) and (min-height: 700px)', () => {
            setPinned(true);
            const distance = PIN_STEP_PX * last;
            // Taller than the viewport: stick once the section's bottom reaches the viewport bottom.
            const stickyTop = () => Math.min(0, window.innerHeight - section.offsetHeight);
            const layout = () => {
                track.style.height = `${section.offsetHeight + distance}px`;
                section.style.position = 'sticky';
                section.style.top = `${stickyTop()}px`;
            };
            layout();
            const startAt = () => track.getBoundingClientRect().top + window.scrollY - stickyTop();
            const trigger = ScrollTrigger.create({
                trigger: track,
                start: startAt,
                end: () => startAt() + distance,
                invalidateOnRefresh: true,
                onRefreshInit: layout,
                onUpdate: (self) => setStep(Math.round(self.progress * last))
            });
            return () => {
                trigger.kill();
                track.style.height = '';
                section.style.position = '';
                section.style.top = '';
                setPinned(false);
            };
        });
        return () => media.revert();
    }, [reduce, last]);

    useEffect(() => {
        if (!playing) return;
        const timer = window.setTimeout(() => setStep((value) => Math.min(last, value + 1)), AUTOPLAY_MS);
        return () => window.clearTimeout(timer);
    }, [playing, step, last]);

    const takeOver = () => setAutoplay(false);
    const goTo = (index: number) => {
        takeOver();
        setStep(index);
    };
    const progress = step / last;

    return (
        <div ref={rootRef} className='flex flex-col gap-8 rounded-[16px] border border-line bg-white p-6 sm:p-8'>
            <div className='flex flex-wrap gap-4'>
                <Select
                    label={labels.degree}
                    value={degree}
                    onChange={(value) => {
                        takeOver();
                        setDegree(value);
                    }}>
                    {degrees.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </Select>
                <Select
                    label={labels.career}
                    value={category}
                    onChange={(value) => {
                        takeOver();
                        setCategory(value);
                    }}>
                    {careers.map((item) => (
                        <option key={item.category} value={item.category}>
                            {item.career}
                        </option>
                    ))}
                </Select>
            </div>

            {/* Stations */}
            <div className='-mx-2 overflow-x-auto px-2 pb-1'>
                <div className='relative min-w-[600px]'>
                    <div aria-hidden='true' className='absolute top-[21px] right-[10%] left-[10%] h-0.5 bg-line' />
                    <div aria-hidden='true' className='absolute top-[21px] right-[10%] left-[10%] h-0.5'>
                        <m.div
                            className='h-full origin-left bg-navy'
                            initial={false}
                            animate={{ scaleX: progress }}
                            transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}
                        />
                        <m.span
                            className='absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral shadow-[0_0_0_6px_rgb(255_101_117/0.18),0_0_18px_rgb(255_101_117/0.6)]'
                            initial={false}
                            animate={{ left: `${progress * 100}%`, opacity: atGoal ? 0 : 1 }}
                            transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}
                        />
                    </div>
                    <ol className='relative grid grid-cols-5'>
                        {stations.map((station, index) => {
                            const done = index < step;
                            const active = index === step;
                            const isGoal = index === last;
                            return (
                                <li key={index} className='relative flex flex-col items-center gap-3 text-center'>
                                    {active && playing ? (
                                        <span
                                            aria-hidden='true'
                                            className='absolute top-0 size-11 animate-ping rounded-full bg-coral/25 [animation-duration:1.6s]'
                                        />
                                    ) : null}
                                    <button
                                        type='button'
                                        onClick={() => goTo(index)}
                                        aria-label={`${isGoal ? 'Goal' : `Step ${index + 1}`}: ${station.label}`}
                                        aria-current={active ? 'step' : undefined}
                                        className={cn(
                                            'relative flex size-11 items-center justify-center rounded-full border-2 font-poppins text-[15px] font-semibold transition-[background-color,border-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy',
                                            active &&
                                                'border-coral bg-white text-coral shadow-[0_0_0_5px_var(--color-coral-soft)]',
                                            done && 'border-navy bg-navy text-white',
                                            !active &&
                                                !done &&
                                                'border-[#CDD2DF] bg-white text-ink-muted hover:border-navy/50'
                                        )}>
                                        {done ? (
                                            <Check className='size-[18px]' strokeWidth={2.6} aria-hidden='true' />
                                        ) : isGoal ? (
                                            <Flag className='size-[18px]' aria-hidden='true' />
                                        ) : (
                                            index + 1
                                        )}
                                    </button>
                                    <span
                                        className={cn(
                                            'max-w-[130px] text-sm leading-snug transition-colors duration-300',
                                            active ? 'font-semibold text-navy' : 'font-medium text-ink-muted'
                                        )}>
                                        {station.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>

            {/* Detail panel */}
            <div className='relative flex flex-wrap items-start gap-x-8 gap-y-6 overflow-hidden rounded-[12px] bg-[#F6F7FB] p-6 sm:p-7'>
                <div className='relative min-w-0 flex-[999_1_340px] overflow-hidden'>
                    <AnimatePresence mode='wait' initial={false}>
                        <m.div
                            key={`${step}-${degree}-${category}`}
                            initial={{ opacity: 0, x: 28 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.35, ease: EASE_OUT }}
                            className='flex flex-col gap-3'>
                            <div className='flex flex-wrap items-center gap-3'>
                                <span className='font-poppins text-[28px] leading-none font-semibold text-coral tabular-nums'>
                                    {String(step + 1).padStart(2, '0')}
                                </span>
                                <h3 className='font-poppins text-[22px] leading-snug font-semibold text-navy'>
                                    {current.title}
                                </h3>
                            </div>
                            <p className='text-base leading-relaxed text-ink-muted'>{current.text}</p>
                            <ul className='mt-1 flex flex-wrap gap-x-6 gap-y-2'>
                                {current.items.map((item, index) => (
                                    <m.li
                                        key={item}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: 0.15 + index * 0.08, ease: EASE_OUT }}
                                        className='inline-flex items-center gap-2 text-[15px] text-navy'>
                                        <Check className='size-4 text-coral' strokeWidth={2.6} aria-hidden='true' />
                                        {item}
                                    </m.li>
                                ))}
                            </ul>
                            {atGoal ? (
                                <Link
                                    href={course?.href ?? labels.fallbackHref}
                                    className='mt-2 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                    {course ? `${labels.courseCta}: ${course.title}` : labels.courseCta}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            ) : null}
                        </m.div>
                    </AnimatePresence>
                </div>
                <div className='ml-auto flex flex-[0_1_auto] flex-col items-start gap-4 sm:items-end'>
                    {current.time ? (
                        <span className='inline-flex items-center gap-2 rounded-[6px] bg-navy px-3 py-1.5 text-sm font-semibold text-white'>
                            <Clock3 className='size-3.5' aria-hidden='true' />
                            {current.time}
                        </span>
                    ) : null}
                    <div className='flex gap-2'>
                        <button
                            type='button'
                            onClick={() => goTo(Math.max(0, step - 1))}
                            disabled={step === 0}
                            aria-label='Previous step'
                            className='relative flex size-11 items-center justify-center rounded-[8px] border border-[#CDD2DF] bg-white text-navy transition-colors duration-200 enabled:hover:border-navy disabled:cursor-default disabled:opacity-40'>
                            <ChevronLeft className='size-[18px]' aria-hidden='true' />
                        </button>
                        <button
                            type='button'
                            onClick={() => goTo(Math.min(last, step + 1))}
                            disabled={atGoal}
                            className='flex h-11 items-center gap-1.5 rounded-[8px] bg-coral px-[18px] text-[15px] font-semibold text-white transition-colors duration-200 enabled:hover:bg-crimson disabled:cursor-default disabled:opacity-40'>
                            Next step
                            <ChevronRight className='size-4' aria-hidden='true' />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
